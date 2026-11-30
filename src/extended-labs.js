import JsBarcode from 'jsbarcode'
import createQRCode from 'qrcode-generator'

const archivePrefix = new TextEncoder().encode('JobsZlib1:')
const archiveLimit = 2_000_000
const identityWeights = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]

function panel(container, tools, title) {
  const { el, t } = tools
  const section = el('section', { class: 'lab-panel' }, el('h3', {}, t(title)))
  container.append(section)
  return section
}

function button(tools, name, onClick) {
  return tools.el('button', { type: 'button', onClick }, tools.t(name))
}

function field(tools, title, tag, attrs = {}, value = '') {
  const { el, t } = tools
  const control = el(tag, { 'aria-label': t(title), ...attrs })
  control.value = value
  return [el('label', {}, el('span', {}, t(title)), control), control]
}

function status(tools) {
  return tools.el('p', { role: 'status', 'aria-live': 'polite' })
}

async function copyValue(value, feedback, t) {
  try {
    await navigator.clipboard.writeText(value)
    feedback.textContent = t('已复制到剪贴板')
  } catch {
    feedback.textContent = t('剪贴板不可用，请手动复制。')
  }
}

function drawQR(canvas, content, correction) {
  const code = createQRCode(0, correction)
  code.addData(content)
  code.make()
  const modules = code.getModuleCount()
  const unit = Math.floor(canvas.width / (modules + 8))
  const offset = Math.floor((canvas.width - unit * modules) / 2)
  const context = canvas.getContext('2d')
  context.fillStyle = '#fff'
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.fillStyle = '#000'
  for (let row = 0; row < modules; row += 1) {
    for (let column = 0; column < modules; column += 1) {
      if (code.isDark(row, column)) context.fillRect(offset + column * unit, offset + row * unit, unit, unit)
    }
  }
}

function barcodeLab(container, tools) {
  const { el, t } = tools
  const section = panel(container, tools, '二维码和 Code128')
  const feedback = status(tools)
  const data = [
    { title: '复制二维码内容', value: 'https://jobs.dev/hello', type: 'qr' },
    { title: '复制带 Logo 的二维码内容', value: 'https://www.google.com', type: 'logo' },
    { title: '复制条形码内容', value: 'JOBS-2025-10-18', type: 'barcode' },
  ]
  for (const { title, value, type } of data) {
    const canvas = el('canvas', { 'aria-hidden': 'true' })
    canvas.width = type === 'barcode' ? 252 : 180
    canvas.height = type === 'barcode' ? 92 : 180
    if (type === 'barcode') {
      JsBarcode(canvas, value, { format: 'CODE128', width: 1, height: 68, fontSize: 13, margin: 8 })
    } else {
      drawQR(canvas, value, type === 'logo' ? 'H' : 'M')
      if (type === 'logo') {
        const logo = new Image()
        logo.onload = () => {
          const context = canvas.getContext('2d')
          context.fillStyle = '#fff'
          context.fillRect(77, 77, 26, 26)
          context.drawImage(logo, 80, 80, 20, 20)
        }
        logo.src = `${import.meta.env.BASE_URL}assets/jobs.png`
      }
    }
    section.append(el('figure', {},
      el('button', { type: 'button', 'aria-label': t(title), onClick: () => copyValue(value, feedback, t) }, canvas),
      el('figcaption', {}, value),
    ))
  }
  section.append(feedback)
}

async function readArchive(stream, limit) {
  const reader = stream.getReader()
  const chunks = []
  let length = 0
  try {
    for (;;) {
      const { value, done } = await reader.read()
      if (done) break
      length += value.byteLength
      if (length > limit) {
        await reader.cancel()
        throw new Error('归档超出大小上限')
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }
  const bytes = new Uint8Array(length)
  let offset = 0
  for (const chunk of chunks) {
    bytes.set(chunk, offset)
    offset += chunk.length
  }
  return bytes
}

function archiveLab(container, tools) {
  const { t } = tools
  const section = panel(container, tools, '字符串压缩和解压')
  const [plainField, plain] = field(tools, '原始文本', 'textarea', { rows: 4 }, '这是一个需要压缩的字符串')
  const [archiveField, archive] = field(tools, '压缩归档', 'textarea', { rows: 4 })
  const feedback = status(tools)
  const lifetime = new AbortController()
  let busy = false
  async function run(decode) {
    if (busy) return
    busy = true
    compress.disabled = true
    decompress.disabled = true
    try {
      const text = decode ? archive.value.replace(/\s+/g, '') : plain.value
      if (text.length > archiveLimit * (decode ? 2 : 1)) throw new Error('归档超出大小上限')
      const input = decode ? Uint8Array.fromBase64(text, { lastChunkHandling: 'strict' }) : new TextEncoder().encode(text)
      if (input.length > archiveLimit) throw new Error('归档超出大小上限')
      const data = new Blob([decode ? input.subarray(archivePrefix.length) : input]).stream()
      if (decode && !archivePrefix.every((byte, index) => byte === input[index])) {
        throw new Error('仅支持 JobsZlib1 归档')
      }
      const transform = decode ? new DecompressionStream('deflate-raw') : new CompressionStream('deflate-raw')
      const result = await readArchive(data.pipeThrough(transform, { signal: lifetime.signal }), archiveLimit)
      if (lifetime.signal.aborted) return
      if (decode) {
        plain.value = new TextDecoder('utf-8', { fatal: true }).decode(result)
      } else {
        const payload = new Uint8Array(archivePrefix.length + result.length)
        payload.set(archivePrefix)
        payload.set(result, archivePrefix.length)
        archive.value = payload.toBase64()
      }
      feedback.textContent = t(decode ? '解压完成' : '压缩完成')
    } catch (error) {
      if (!lifetime.signal.aborted) feedback.textContent = t(error instanceof Error ? error.message : '归档处理失败')
    } finally {
      busy = false
      compress.disabled = false
      decompress.disabled = false
    }
  }
  const compress = button(tools, '压缩', () => run(false))
  const decompress = button(tools, '解压', () => run(true))
  section.append(plainField, archiveField, compress, decompress, feedback)
  return () => lifetime.abort()
}

function randomLab(container, tools) {
  const { el, t } = tools
  const section = panel(container, tools, '随机数测试')
  const values = el('ul', { 'aria-label': t('随机数结果'), 'aria-live': 'polite' })
  const ranges = [[0, 20, false], [0, 30, true], [4, 9, false], [4, 9, true], [2, 9, true], [3, 7, true],
    [0, 100, false], [0, 100, true], [100, 200, false], [100, 200, true]]
  function roll() {
    values.replaceChildren(...ranges.map(([low, high, inclusive]) => {
      const value = low + Math.floor(Math.random() * (high - low + Number(inclusive)))
      return el('li', {}, `[${low}, ${high}${inclusive ? ']' : ')'} → ${value}`)
    }))
  }
  section.append(button(tools, '重新生成', roll), values)
  roll()
}

function codableLab(container, tools) {
  const { el, t } = tools
  const section = panel(container, tools, '安全 JSON 解码')
  const sample = { id: '42', name: 777, vip: 'true', score: '3.14', homepage: '' }
  const [label, input] = field(tools, 'JSON 输入', 'textarea', { rows: 7 }, JSON.stringify(sample, null, 2))
  const output = el('pre', { role: 'status', 'aria-live': 'polite' })
  function decode() {
    try {
      const value = JSON.parse(input.value)
      if (!value || Array.isArray(value) || typeof value !== 'object') throw new Error('根节点须为 JSON 对象')
      const number = field => typeof field === 'number' || (typeof field === 'string' && field.trim())
        ? Number(field) : Number.NaN
      const id = number(value.id)
      const score = number(value.score)
      let homepage = null
      if (typeof value.homepage === 'string' && /^https?:\/\//i.test(value.homepage)) {
        try { homepage = new URL(value.homepage).href } catch { homepage = null }
      }
      output.textContent = JSON.stringify({
        id: Number.isSafeInteger(id) ? id : 0,
        name: ['number', 'boolean', 'string'].includes(typeof value.name) ? String(value.name) : '',
        vip: value.vip === true || ['true', '1'].includes(String(value.vip).trim().toLowerCase()),
        score: Number.isFinite(score) ? score : 0,
        homepage,
      }, null, 2)
    } catch {
      output.textContent = t('无法解码 JSON 对象')
    }
  }
  section.append(label, button(tools, '填入示例', () => { input.value = JSON.stringify(sample, null, 2) }),
    button(tools, '开始解码', decode), output)
}

function photoLab(container, tools) {
  const { el, t } = tools
  const section = panel(container, tools, '本机照片预览与滤镜')
  const [fileField, file] = field(tools, '选择照片', 'input', { type: 'file', accept: 'image/*' })
  const picture = el('img', { alt: t('本机照片预览'), hidden: true })
  picture.style.maxWidth = '100%'
  const feedback = status(tools)
  const [filterField, filter] = field(tools, '滤镜', 'select')
  for (const [value, text] of [['none', '原图'], ['grayscale(1)', '黑白'], ['sepia(1)', '复古']]) {
    filter.append(el('option', { value }, t(text)))
  }
  let fileURL = ''
  function clear() {
    if (fileURL) URL.revokeObjectURL(fileURL)
    fileURL = ''
    picture.removeAttribute('src')
    picture.hidden = true
  }
  file.addEventListener('change', () => {
    clear()
    const selected = file.files[0]
    if (!selected) return
    if (!selected.type.startsWith('image/')) {
      feedback.textContent = t('请选择图片文件')
      return
    }
    fileURL = URL.createObjectURL(selected)
    picture.src = fileURL
    picture.hidden = false
    feedback.textContent = selected.name
  })
  filter.addEventListener('change', () => { picture.style.filter = filter.value })
  section.append(fileField, filterField, picture, feedback)
  return clear
}

function checksum(body) {
  const total = identityWeights.reduce((sum, weight, index) => sum + weight * Number(body[index]), 0)
  return '10X98765432'[total % 11]
}

function identityLab(container, tools) {
  const { t } = tools
  const section = panel(container, tools, '中国大陆公民身份证号码校验')
  const [label, input] = field(tools, '身份证号码', 'input', { maxlength: 22, autocomplete: 'off' })
  const feedback = status(tools)
  function validate() {
    let value = input.value.trim().toUpperCase()
    if (/^[1-9]\d{14}$/.test(value)) {
      const body = `${value.slice(0, 6)}19${value.slice(6)}`
      value = body + checksum(body)
    }
    if (!/^[1-9]\d{16}[0-9X]$/.test(value)) {
      feedback.textContent = t('号码格式无效')
      return
    }
    const birthday = `${value.slice(6, 10)}-${value.slice(10, 12)}-${value.slice(12, 14)}`
    const date = new Date(`${birthday}T00:00:00Z`)
    const validDate = Number.isFinite(+date) && date <= new Date() && date.toISOString().startsWith(`${birthday}T`)
    const validChecksum = value[17] === checksum(value.slice(0, 17))
    feedback.textContent = t(validDate && validChecksum ? '格式校验通过' : '出生日期或校验位无效')
  }
  section.append(label, button(tools, '自动填入示例', () => {
    const body = '11010120000101001'
    input.value = body + checksum(body)
  }), button(tools, '开始校验', validate), feedback)
}

function promiseLab(container, tools) {
  const { el, t } = tools
  const section = panel(container, tools, 'Promise 异步组合')
  const log = el('ol', { 'aria-live': 'polite' })
  const pending = new Map()
  let active = true
  const buttons = []
  function trace(message) {
    if (active) log.append(el('li', {}, message))
  }
  function fixture(name, delay, rejected = false) {
    trace(`${t('开始')} ${name}`)
    return new Promise((resolve, reject) => {
      const handle = setTimeout(() => {
        pending.delete(handle)
        trace(`${t(rejected ? '失败' : '完成')} ${name}`)
        if (rejected) reject(new Error(name))
        else resolve(name)
      }, delay)
      pending.set(handle, reject)
    })
  }
  const operations = [
    ['串行依赖', async () => [await fixture('A', 180), await fixture('B', 210)]],
    ['并发聚合', () => Promise.all([fixture('A', 260), fixture('B', 140), fixture('C', 200)])],
    ['失败回退', () => fixture('A', 180, true).catch(() => active ? fixture('B', 130) : '')],
    ['部分成功', async () => (await Promise.allSettled([fixture('A', 180), fixture('B', 140, true)]))
      .flatMap(result => result.status === 'fulfilled' ? [result.value] : [])],
    ['竞争与超时', () => Promise.race([fixture('A', 260), fixture('B', 140)])],
  ]
  for (const [label, operation] of operations) {
    const control = button(tools, label, async () => {
      for (const item of buttons) item.disabled = true
      log.replaceChildren()
      try {
        const result = await operation()
        trace(`${t('结果')} ${Array.isArray(result) ? result.join(' · ') : result}`)
      } catch {
        trace(t('操作未完成'))
      } finally {
        for (const [handle, reject] of pending) {
          clearTimeout(handle)
          reject(new Error('Cancelled'))
        }
        pending.clear()
        for (const item of buttons) item.disabled = false
      }
    })
    buttons.push(control)
    section.append(control)
  }
  section.append(log)
  return () => {
    active = false
    for (const [handle, reject] of pending) {
      clearTimeout(handle)
      reject(new Error('Cancelled'))
    }
    pending.clear()
  }
}

function clipboardLab(container, tools) {
  const { t } = tools
  const section = panel(container, tools, '系统剪贴板')
  const [label, input] = field(tools, '剪贴板文本', 'textarea', { rows: 4 }, '财神到，四季发财！！！！')
  const feedback = status(tools)
  const paste = button(tools, '读取剪贴板', async () => {
    try {
      input.value = await navigator.clipboard.readText()
      feedback.textContent = t('已读取剪贴板')
    } catch {
      feedback.textContent = t('剪贴板暂不可用，可在文本框手动粘贴。')
    }
  })
  section.append(label, button(tools, '复制', () => copyValue(input.value, feedback, t)), paste, feedback)
}

function tabsLab(container, tools) {
  const { el, t } = tools
  const section = panel(container, tools, '标签栏')
  const preview = el('div', { id: 'demo-tab-content', role: 'tabpanel' })
  const list = el('div', { role: 'tablist', 'aria-label': t('标签栏') })
  const titles = ['Demo', '消息', '我的']
  let selected = 0
  function choose(index, focus = false) {
    selected = index
    for (const [position, tab] of tabs.entries()) {
      tab.setAttribute('aria-selected', String(position === index))
      tab.tabIndex = position === index ? 0 : -1
    }
    preview.setAttribute('aria-labelledby', tabs[index].id)
    preview.textContent = t(titles[index])
    if (focus) tabs[index].focus()
  }
  const tabs = titles.map((title, index) => el('button', {
    id: `demo-tab-${index}`, type: 'button', role: 'tab', 'aria-controls': preview.id,
    onClick: () => choose(index),
  }, t(title)))
  const keys = { ArrowLeft: () => (selected + 2) % 3, ArrowRight: () => (selected + 1) % 3, Home: () => 0, End: () => 2 }
  list.addEventListener('keydown', event => {
    if (Object.hasOwn(keys, event.key)) {
      event.preventDefault()
      choose(keys[event.key](), true)
    }
  })
  list.append(...tabs)
  section.append(list, preview)
  choose(0)
}

function selectionLab(container, tools) {
  const { el, t } = tools
  const section = panel(container, tools, '弹出选项')
  const summary = el('summary', {}, t('展开选择'))
  const options = el('details', {}, summary)
  const feedback = status(tools)
  for (const label of ['选项一', '选项二', '选项三']) {
    options.append(button(tools, label, () => {
      summary.textContent = t(label)
      feedback.textContent = `${t('已选')} ${t(label)}`
      options.open = false
      summary.focus()
    }))
  }
  section.append(options, feedback)
}

function formLab(container, tools, id) {
  const { el, t } = tools
  const multiline = id === 'UITextViewDemoVC'
  const section = panel(container, tools, multiline ? '多行文本输入' : '普通输入与密码')
  const [label, input] = field(tools, multiline ? '输入多行文本' : '输入文本', multiline ? 'textarea' : 'input', { maxlength: 160 })
  const feedback = status(tools)
  const update = () => { feedback.textContent = `${t('输入字符数')} ${Array.from(input.value).length}` }
  input.addEventListener('input', update)
  section.append(label)
  let password
  if (!multiline) {
    const [passwordLabel, control] = field(tools, '输入密码', 'input', { type: 'password', autocomplete: 'off' })
    password = control
    const reveal = button(tools, '显示密码', () => {
      const show = control.type === 'password'
      control.type = show ? 'text' : 'password'
      reveal.textContent = t(show ? '隐藏密码' : '显示密码')
    })
    section.append(passwordLabel, reveal)
  }
  section.append(feedback, el('div', {}, button(tools, '收起键盘', () => {
    input.blur()
    password?.blur()
  }), button(tools, '清空', () => {
    input.value = ''
    if (password) password.value = ''
    update()
  })))
  update()
}

function lunarLab(container, tools) {
  const { t } = tools
  const section = panel(container, tools, '农历')
  const today = new Date()
  const iso = [today.getFullYear(), today.getMonth() + 1, today.getDate()].map((part, index) =>
    String(part).padStart(index === 0 ? 4 : 2, '0'),
  ).join('-')
  const [label, input] = field(tools, '日期', 'input', { type: 'date' }, iso)
  const feedback = status(tools)
  const chineseCalendar = new Intl.DateTimeFormat('zh-CN-u-ca-chinese', { dateStyle: 'full', timeZone: 'UTC' })
  function update() {
    if (!input.value) {
      feedback.textContent = t('请选择日期')
      return
    }
    feedback.textContent = `${t('当前选中')} ${chineseCalendar.format(input.valueAsDate)}`
  }
  input.addEventListener('change', update)
  section.append(label, feedback)
  update()
}

function textPreviewLab(container, tools, id) {
  const { el, t } = tools
  const bulleted = id === 'JobsBulletTextDemoVC'
  const section = panel(container, tools, bulleted ? '带圆点文本' : '文本预览')
  const sample = bulleted ? '功能实验室\n文本与交互\n主题与语言' : '功能实验室 · Jobs Demo'
  const [label, input] = field(tools, '编辑后实时预览', 'textarea', { rows: 4 }, sample)
  const output = el(bulleted ? 'ul' : 'p', { 'aria-label': t('文本预览'), 'aria-live': 'polite' })
  output.style.whiteSpace = 'pre-wrap'
  const emphasis = el('button', { type: 'button', 'aria-pressed': 'false', onClick: () => {
    const active = emphasis.getAttribute('aria-pressed') === 'true'
    emphasis.setAttribute('aria-pressed', String(!active))
    output.style.fontWeight = active ? '' : '700'
  } }, t('强调文字'))
  function update() {
    if (bulleted) output.replaceChildren(...input.value.split('\n').filter(Boolean).map(line => el('li', {}, line)))
    else output.textContent = input.value
  }
  input.addEventListener('input', update)
  section.append(label, emphasis, output)
  update()
}

function carouselLab(container, tools, id) {
  const { el, t } = tools
  const section = panel(container, tools, '卡片轮播')
  const output = status(tools)
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const cards = ['功能实验室', '常用控件', '系统工具']
  let current = 0
  let cycle
  function show(index) {
    current = (index + cards.length) % cards.length
    output.textContent = `${current + 1} / ${cards.length}  ${t(cards[current])}`
  }
  function stop() {
    clearInterval(cycle)
    cycle = undefined
    rotate.textContent = t('自动播放')
  }
  function play() {
    if (cycle) return
    cycle = setInterval(() => show(current + 1), 2600)
    rotate.textContent = t('暂停播放')
  }
  const rotate = button(tools, '自动播放', () => cycle ? stop() : play())
  const previous = button(tools, '上一项', () => { stop(); show(current - 1) })
  const next = button(tools, '下一项', () => { stop(); show(current + 1) })
  section.append(output, el('div', {}, previous, next, rotate))
  show(0)
  if (id === 'JobsMarqueeDemoVC' && !reducedMotion.matches) play()
  return stop
}

export const extendedLabs = {
  QRCodeDemoVC: { mount: barcodeLab, status: 'supported' },
  JobsStringCompressionDemoVC: { mount: archiveLab, status: 'partial' },
  JobsRandomNumberDemoVC: { mount: randomLab, status: 'supported' },
  SafeCodableDemoVC: { mount: codableLab, status: 'partial' },
  PhotoAlbumDemoVC: { mount: photoLab, status: 'partial' },
  CNIDDemoVC: { mount: identityLab, status: 'supported' },
  PromiseKitDemoVC: { mount: promiseLab, status: 'supported' },
  JobsClipboardCueDemoVC: { mount: clipboardLab, status: 'supported' },
  TabBarDemoVC: { mount: tabsLab, status: 'supported' },
  JobsContextMenuDemoVC: { mount: selectionLab, status: 'partial' },
  UITextFieldDemoVC: { mount: formLab, status: 'supported' },
  UITextViewDemoVC: { mount: formLab, status: 'supported' },
  KeyboardDemoVC: { mount: formLab, status: 'partial' },
  LunarDemoVC: { mount: lunarLab, status: 'supported' },
  RichTextDemoVC: { mount: textPreviewLab, status: 'partial' },
  JobsBulletTextDemoVC: { mount: textPreviewLab, status: 'supported' },
  JobsInteractiveLabelDemoVC: { mount: textPreviewLab, status: 'partial' },
  JobsMarqueeDemoVC: { mount: carouselLab, status: 'partial' },
  JobsCardStackDemoVC: { mount: carouselLab, status: 'partial' },
}
