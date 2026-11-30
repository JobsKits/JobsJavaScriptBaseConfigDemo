import { JobsAdvancedList, JobsAdvancedListConfig, JobsAdvancedListModel } from '@jobs-web/advanced-list';
import '@jobs-web/advanced-list/style.css';
import { button, el } from './dom.js';

export function mountMessageList(container, { t }) {
  const entries = Array.from({ length: 12 }, (_, index) => ({
    id: index + 1,
    title: t('消息') + ' ' + (index + 1),
    detail: t('这是第 %d 条消息的正文示例。').replace('%d', index + 1),
  }));
  const labels = {
    title: t('进阶系统消息页面'), edit: t('编辑'), done: t('完成'), delete: t('删除'),
    confirm: t('删除选中的消息？'), cancel: t('取消'), pin: t('置顶'), unpin: t('取消置顶'),
    empty: t('暂无消息'), grid: t('网格'), list: t('列表'), select: t('多选'),
  };
  const model = new JobsAdvancedListModel().byEntries(entries);
  const config = new JobsAdvancedListConfig().bySwipeActions((item, erase) => [
    { icon: '📌', label: item.pinned ? labels.unpin : labels.pin, run: () => model.byPinning(item.id, !item.pinned) },
    erase,
  ]);
  let detail;
  const advanced = new JobsAdvancedList(model, labels).byConfig(config)
    .byCellBuilder(item => el('span', {}, el('strong', {}, item.title), el('small', {}, item.detail)))
    .byOpen(item => {
      detail = el('dialog', { class: 'lab-dialog', 'aria-label': item.title },
        el('h2', {}, item.title), el('p', {}, item.detail),
        button(t('关闭'), () => detail.close()));
      detail.addEventListener('close', () => detail.remove(), { once: true });
      container.append(detail);
      detail.showModal();
    });
  const ordinary = el('section', { class: 'ordinary-messages', hidden: true },
    ...entries.map(item => el('details', {},
      el('summary', {}, item.title), el('p', {}, item.detail))));
  const entry = el('section', { class: 'message-entry' },
    button(t('一般站内信消息'), () => { ordinary.hidden = !ordinary.hidden; }),
    button(labels.title, () => advanced.show()));
  container.append(entry, ordinary, advanced.dialog);
  return () => {
    detail?.close();
    advanced.dispose();
  };
}
