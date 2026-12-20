"""Run from the repository root with Python Playwright and Chromium."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright


def exercise(browser, width, locale):
    page = browser.new_page(viewport={"width": width, "height": 700},
                            is_mobile=True, has_touch=True, locale=locale)
    errors = []
    page.on("pageerror", lambda error: errors.append(error))
    page.set_default_timeout(4000)
    page.goto(Path("dist/index.html").resolve().as_uri())

    def tap(name):
        page.locator("#" + name).tap()

    def check_dialog():
        assert page.locator("#d").evaluate("d => d.scrollWidth <= d.clientWidth")

    tap("newPage")
    import math
    canvas = page.locator("#c").bounding_box()
    def stroke(points):
        for i, (x, y) in enumerate(points):
            page.mouse.move(canvas["x"]+canvas["width"]*x/360,canvas["y"]+canvas["height"]*y/600)
            if i==0:
                page.mouse.down()
        page.mouse.up()
    def latest():
        return page.evaluate("()=>{let s=JSON.parse(localStorage.studio2);return s.screens.find(p=>p.id===s.current).items.at(-1)}")
    def curve(n):
        return math.copysign(abs(n)**.6,n)
    stroke([(160+60*curve(math.cos(i*math.pi/16)),160+58*curve(math.sin(i*math.pi/16))) for i in range(33)])
    obj=latest()
    assert obj["t"]==17 and obj["w"]==obj["h"],obj
    page.locator("#shapeChoices").get_by_text("Oval",exact=True).tap()
    assert latest()["t"]==14
    page.locator("#shapeChoices").get_by_text("Original" if locale=="en-US" else "Elle çizim",exact=True).tap()
    assert latest()["t"]==16
    tap("undo")
    assert latest()["t"]==14
    tap("newPage")
    corners=[(80,80),(180,80),(180,180),(80,180),(80,80)]
    for start,end in zip(corners,corners[1:]):
        stroke([start,end])
    assert latest()["t"]==17,latest()
    tap("newPage")
    for title in (["CardDraw", "TextTap"] if locale == "en-US" else ["KartB", "MetinD"]):
        tap("add")
        page.locator("#types>button").filter(has_text=title).first.tap()
    tap("stack")
    page.locator("#layerRows .rowName").first.tap()
    page.fill("#txt", "A weekend by the sea\nExplore the coast")
    tap("fitText")
    assert int(page.input_value("#height")) > 34
    check_dialog()
    tap("yes")
    tap("stack")
    for index in (0, 1):
        page.locator("#layerRows input").nth(index).tap()
    check_dialog()
    tap("closeLayers")
    tap("activePage")
    page.fill("#saved input", "Design A")
    page.locator("#saved > button").tap()
    check_dialog()
    tap("done")
    saved = page.evaluate("localStorage.studio2")
    tap("newPage")
    assert page.evaluate("localStorage.studio2") != saved
    tap("activePage")
    page.locator("#saved section button").first.tap()
    page.reload()
    assert page.evaluate("localStorage.studio2") == saved
    assert not errors, errors
    page.close()
    print(width, locale, "passed")


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for width in (320, 360, 412):
        for locale in ("en-US", "tr-TR"):
            exercise(browser, width, locale)
    browser.close()
