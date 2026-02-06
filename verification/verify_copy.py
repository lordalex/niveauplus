from playwright.sync_api import sync_playwright, expect

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    # Grant clipboard permissions
    context = browser.new_context()
    context.grant_permissions(["clipboard-read", "clipboard-write"])

    page = context.new_page()
    page.goto("http://localhost:5173")

    # Wait for the code element
    page.wait_for_selector("code")

    # Click the copy button
    page.click("button[aria-label='Copy install command']")

    # Wait for the "Copied!" text
    page.wait_for_selector("text=Copied!")

    # Wait for the specific background color
    # Note: computed style might vary slightly depending on browser implementation, but exact match usually works for simple css
    button = page.locator("button[aria-label='Copied to clipboard']")
    expect(button).to_have_css("background-color", "rgb(4, 120, 87)")

    # Take screenshot of feedback state
    page.screenshot(path="verification/verification.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
