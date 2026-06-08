from PIL import Image, ImageDraw, ImageFont

# Create 16x16 icon
img16 = Image.new('RGB', (16, 16), color='#667eea')
draw16 = ImageDraw.Draw(img16)
try:
    font16 = ImageFont.truetype("arial.ttf", 10)
except:
    font16 = ImageFont.load_default()
draw16.text((3, 1), "TS", fill='white', font=font16)
img16.save('icons/icon16.png')

# Create 48x48 icon
img48 = Image.new('RGB', (48, 48), color='#667eea')
draw48 = ImageDraw.Draw(img48)
try:
    font48 = ImageFont.truetype("arial.ttf", 30)
except:
    font48 = ImageFont.load_default()
draw48.text((8, 8), "TS", fill='white', font=font48)
img48.save('icons/icon48.png')

# Create 128x128 icon
img128 = Image.new('RGB', (128, 128), color='#667eea')
draw128 = ImageDraw.Draw(img128)
try:
    font128 = ImageFont.truetype("arial.ttf", 80)
except:
    font128 = ImageFont.load_default()
draw128.text((20, 20), "TS", fill='white', font=font128)
img128.save('icons/icon128.png')

print("Icons created successfully!")
print("Files created:")
print("  - icons/icon16.png")
print("  - icons/icon48.png")
print("  - icons/icon128.png")
