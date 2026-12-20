"""Verify editor changes, persistence and exported pixels with Python Playwright."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright


def exercise(page):
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.set_default_timeout(3500)
    page.goto(Path("dist/index.html").resolve().as_uri())

    def tap(key):
        page.locator("#" + key).tap()

    def edit():
        tap("stack")
        page.locator("#layerRows .rowName").first.tap()

    def latest():
        return page.evaluate("""() => {
            const s=JSON.parse(localStorage.studio2);
            return s.screens.find(p=>p.id===s.current).items.at(-1)
        }""")

    tap("newPage")
    tap("add")
    page.locator("#types>button").filter(has_text="ImageDraw").first.tap()
    edit()
    page.locator("#photoFile").set_input_files("dist/192.png")
    page.locator("#photoZoom").wait_for(state="visible")
    page.locator("#photoZoom").fill("1.5")
    page.locator("#shadow").fill("12")
    assert page.eval_on_selector("#d", "d=>d.scrollWidth<=d.clientWidth")
    tap("yes")
    page.reload()
    obj = latest()
    assert obj["photoZoom"] == 1.5 and obj["shadow"] == 12
    assert obj["photo"].startswith("data:image/png;base64,")
    tap("png")
    with page.expect_download() as save:
        page.locator("#exportChoices button").first.tap()
    png = save.value.path().read_bytes()
    assert png[:8] == b"\x89PNG\r\n\x1a\n" and len(png)>10000
    assert int.from_bytes(png[16:20],"big")==1080 and int.from_bytes(png[20:24],"big")==1800
    tap("add")
    page.locator("#types>button").filter(has_text="ButtonDraw").first.tap()
    edit()
    page.select_option("#blend","xy")
    page.fill("#endColor","#ff0099")
    tap("yes")
    assert latest()["blend"]=="xy" and latest()["endColor"]=="#ff0099"
    tap("newPage")
    tap("draw")
    tap("raw")
    rect=page.locator("#c").bounding_box()
    for i,(x,y) in enumerate([(30,30),(140,55),(180,160),(230,105)]):
        page.mouse.move(rect["x"]+x,rect["y"]+y)
        if i==0:
            page.mouse.down()
    page.mouse.up()
    assert latest()["t"]==16
    edit()
    pad=page.locator("#nodes")
    pad.scroll_into_view_if_needed()
    box=pad.bounding_box()
    page.mouse.move(box["x"]+box["width"]*.04,box["y"]+box["height"]*.067)
    page.mouse.down()
    page.mouse.move(box["x"]+70,box["y"]+50,steps=6)
    page.mouse.up()
    tap("yes")
    assert latest()["traces"][0][0][0]>.1
    page.reload()
    assert latest()["traces"][0][0][0]>.1
    tap("newPage")
    tap("draw")
    tap("suggest")
    rect=page.locator("#c").bounding_box()
    for i,(x,y) in enumerate([(30,30),(140,30),(140,140),(30,140),(30,30)]):
        page.mouse.move(rect["x"]+x,rect["y"]+y)
        if i==0:
            page.mouse.down()
    page.mouse.up()
    assert latest()["t"]==16
    page.locator("#shapeChoices").get_by_text("Square", exact=True).tap()
    assert latest()["t"]==17
    tap("undo")
    assert latest()["t"]==16
    assert not errors, errors


with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for width in (320,412):
        page=browser.new_page(viewport={"width":width,"height":740},is_mobile=True,has_touch=True,locale="en-US")
        exercise(page)
        print(width,"effects and stroke editing passed")
        page.close()
    browser.close()
