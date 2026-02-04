import os
import shutil
import re

source_dir = "FRAMES"
target_dir = "public/sequence"

if not os.path.exists(target_dir):
    os.makedirs(target_dir)

files = sorted([f for f in os.listdir(source_dir) if f.endswith(".jpg")])

for i, filename in enumerate(files):
    # Extract index from filename just in case, or just rely on sort order if they are consistent
    # Filename format: frame_000_delay-0.042s.jpg
    # We want: 000.jpg
    
    match = re.search(r'frame_(\d+)_', filename)
    if match:
        idx = match.group(1)
        new_name = f"{idx}.jpg"
        shutil.copy2(os.path.join(source_dir, filename), os.path.join(target_dir, new_name))
        print(f"Copied {filename} to {new_name}")
    else:
        print(f"Skipping {filename} (no pattern match)")
