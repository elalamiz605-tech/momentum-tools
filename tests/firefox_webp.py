"""Verify actual WebP files on disk in stock Firefox via Mozilla geckodriver."""
import base64
import os
import shutil
import tempfile
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.firefox.service import Service
from selenium.webdriver.support.ui import Select, WebDriverWait


def check_export(driver, root, folder, action):
    driver.get(f"{root}/image-{action}/")
    wait = WebDriverWait(driver, 10)

    def element(name):
        return driver.find_element(By.ID, name)

    if action == "compressor":
        wait.until(lambda _: element("deny").is_displayed())
        element("deny").click()
    source = folder / f"{action}.png"
    driver.save_screenshot(str(source))
    element("file").send_keys(str(source))
    wait.until(lambda _: element("download").is_displayed())
    if action == "compressor":
        element("quality").send_keys(Keys.HOME)
    else:
        Select(element("format")).select_by_value("webp")
    target = folder / f"{action}-momentum.webp"
    wait.until(lambda _: element("download").is_displayed()
               and element("download").get_attribute("download") == target.name)
    expected = driver.execute_async_script("""
        const done = arguments[arguments.length - 1];
        const reader = new FileReader();
        reader.onload = () => done(reader.result.split(",")[1]);
        fetch(document.querySelector("#preview").src)
          .then(response => response.blob()).then(blob => reader.readAsDataURL(blob));
    """)
    element("download").click()

    def saved(_):
        if not target.is_file():
            return False
        data = target.read_bytes()
        return (data[:4] == b"RIFF" and data[8:12] == b"WEBP"
                and len(data) == int.from_bytes(data[4:8], "little") + 8)
    wait.until(saved, f"Incomplete or missing {target.name}")
    if target.read_bytes() != base64.b64decode(expected):
        raise AssertionError("Downloaded bytes differ from the preview")
    print(driver.capabilities["browserVersion"], target.name, target.stat().st_size)


with tempfile.TemporaryDirectory() as tmp, ThreadingHTTPServer(
    ("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory="dist")
) as server:
    Thread(target=server.serve_forever, daemon=True).start()
    options = webdriver.FirefoxOptions()
    options.add_argument("-headless")
    options.binary_location = os.environ.get("FIREFOX_BIN") or shutil.which("firefox")
    options.set_preference("browser.download.folderList", 2)
    options.set_preference("browser.download.dir", tmp)
    with webdriver.Firefox(service=Service(shutil.which("geckodriver")), options=options) as browser:
        for tool in ("compressor", "converter"):
            check_export(browser, f"http://127.0.0.1:{server.server_port}", Path(tmp), tool)
    server.shutdown()
