#!/bin/bash
mkdir -p public/sequence
cd FRAMES
ls | sort | awk '
{
    # Extract number from filename like frame_000_delay...
    if (match($0, /[0-9]+/)) {
        num = substr($0, RSTART, RLENGTH)
        # Pad with zeros to 3 digits just in case, though the source seems padded
        formatted_num = sprintf("%03d", num)
        # Construct new name
        new_name = formatted_num ".jpg"
        print "cp " $0 " ../public/sequence/" new_name
    }
}' | sh
echo "Assets organized."
