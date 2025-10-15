import XCTest
@testable import RingVisitorIdentifier

final class AppDelegateTests: XCTestCase {
    func testAnnounceDoesNotCrash() {
        let appDelegate = AppDelegate()
        appDelegate.announce(text: "Visitor detected: Test User")
        XCTAssertTrue(true) // No exception is success for this smoke test
    }
}
