import UIKit
import UserNotifications
import AVFoundation

class AppDelegate: UIResponder, UIApplicationDelegate, UNUserNotificationCenterDelegate {
    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey : Any]? = nil) -> Bool {
        UNUserNotificationCenter.current().delegate = self
        let identifyAudio = UNNotificationAction(identifier: "IDENTIFY_AUDIO", title: "Identify audibly", options: [])
        let identifyText = UNNotificationAction(identifier: "IDENTIFY_TEXT", title: "Identify text only", options: [])
        let doNotIdentify = UNNotificationAction(identifier: "DO_NOT_IDENTIFY", title: "Do not identify", options: [.destructive])
        let category = UNNotificationCategory(identifier: "VISITOR_ACTIONS", actions: [identifyAudio, identifyText, doNotIdentify], intentIdentifiers: [], options: [])
        UNUserNotificationCenter.current().setNotificationCategories([category])
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge]) { granted, _ in
            print("notifications granted?", granted)
        }
        application.registerForRemoteNotifications()
        return true
    }

    func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
        let userInfo = response.notification.request.content.userInfo
        let data = userInfo["data"] as? [String:Any]
        let name = data?["name"] as? String ?? "Unknown visitor"
        switch response.actionIdentifier {
        case "IDENTIFY_AUDIO":
            announce(text: "Visitor detected: " + name)
        case "IDENTIFY_TEXT":
            print("Identify text chosen:", name)
        default:
            break
        }
        completionHandler()
    }

    func announce(text: String) {
        let utterance = AVSpeechUtterance(string: text)
        AVSpeechSynthesizer().speak(utterance)
    }
}
