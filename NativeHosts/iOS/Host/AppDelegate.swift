//
//  AppDelegate.swift
//  JobsJavaScriptDemoHost
//
//  Created by Jobs on 2026年11月30日，星期一.
//

import UIKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {}

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {

    var window: UIWindow?

    func scene(_ scene: UIScene,
               willConnectTo session: UISceneSession,
               options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else {
            return
        }

        window = UIWindow.make(scene: windowScene, root: WebHostViewController())
            .byMakeKeyAndVisible()
    }
}

private extension UIWindow {

    static func make(scene: UIWindowScene, root: UIViewController) -> UIWindow {
        let window = UIWindow(windowScene: scene)
        window.rootViewController = root
        return window
    }

    func byMakeKeyAndVisible() -> Self {
        makeKeyAndVisible()
        return self
    }
}
