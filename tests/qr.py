import cv2
import sys
from pathlib import Path
for index, expected in enumerate(["https://example.com?item=7","https://example.com#review","https://example.com?item=7#review"]):
    img = cv2.imread(str(Path(sys.argv[1]) / f"qr{index}.png"))
    payload, pts, grid = cv2.QRCodeDetector().detectAndDecode(img)
    assert payload == expected, (payload, expected)
    pitch = img.shape[1] / (grid.shape[1] + 8)
    assert abs(pts[0, 0, 0] / pitch - 4) < 0.15
    print(img.shape, payload, round(pts[0, 0, 0] / pitch,2), "modules")
