import cv2
import torch
import open_clip
import serial
import time

from PIL import Image
import tkinter as tk
from threading import Thread


# ============================================================
# CONFIGURATION
# ============================================================

SERIAL_PORT = "COM13"       # CHANGE THIS TO YOUR ARDUINO PORT
BAUD_RATE = 9600

# Capture images for 1 second
CAPTURE_TIME = 1.0

# Minimum confidence required
CONFIDENCE_THRESHOLD = 0.50

# ROI size
ROI_SCALE = 0.65

# Number of frames processed per cycle
FRAMES_PER_CYCLE = 10


# ============================================================
# DEVICE
# ============================================================

DEVICE = (
    "cuda"
    if torch.cuda.is_available()
    else "cpu"
)

print(f"Using device: {DEVICE}")


# ============================================================
# MATERIAL PROMPTS
# ============================================================

MATERIALS = {

    # --------------------------------------------------------
    # NONE
    # --------------------------------------------------------

    "NONE": [
        "an empty sorting area",
        "an empty square with no object",
        "no object is present",
        "an empty table",
        "an empty surface",
        "only the background is visible",
        "an empty background",
        "nothing inside the sorting area",
        "a clear empty area",
        "no waste object present",
    ],


    # --------------------------------------------------------
    # METAL
    # --------------------------------------------------------

    "METAL": [
        "a close-up photograph of a metal object",
        "an object made primarily from metal",
        "a metallic household object",
        "an aluminum object",
        "a steel object",
        "an aluminum beverage can",
        "a metal food can",
        "a shiny rigid metallic object",
        "a reflective silver metal surface",
        "a piece of recyclable metal waste",
    ],


    # --------------------------------------------------------
    # PLASTIC
    # --------------------------------------------------------

    "PLASTIC": [
        "a close-up photograph of a plastic object",
        "an object made primarily from plastic",
        "a plastic household object",
        "a plastic bottle",
        "a plastic food container",
        "a transparent plastic container",
        "a colored plastic object",
        "a lightweight molded plastic object",
        "a piece of plastic packaging",
        "a piece of recyclable plastic waste",
    ],


    # --------------------------------------------------------
    # PAPER
    # --------------------------------------------------------

    "PAPER": [
        "a close-up photograph of a paper object",
        "an object made primarily from paper",
        "a sheet of paper",
        "a printed sheet of paper",
        "a newspaper",
        "a magazine page",
        "a notebook page",
        "thin flexible paper material",
        "flat printable paper material",
        "a piece of recyclable paper waste",
    ],
}


# ============================================================
# LOAD CLIP MODEL
# ============================================================

print()
print("Loading CLIP model...")

model, _, preprocess = open_clip.create_model_and_transforms(
    "ViT-B-16",
    pretrained="laion2b_s34b_b88k",
)

model = model.to(DEVICE)
model.eval()

tokenizer = open_clip.get_tokenizer(
    "ViT-B-16"
)

print("CLIP model loaded.")


# ============================================================
# CREATE TEXT EMBEDDINGS
# ============================================================

def create_material_embeddings():

    embeddings = []

    with torch.no_grad():

        for material, prompts in MATERIALS.items():

            text = tokenizer(
                prompts
            ).to(DEVICE)

            features = model.encode_text(
                text
            )

            features = (
                features /
                features.norm(
                    dim=-1,
                    keepdim=True
                )
            )

            # Average all prompts
            material_embedding = (
                features.mean(dim=0)
            )

            # Normalize
            material_embedding = (
                material_embedding /
                material_embedding.norm()
            )

            embeddings.append(
                material_embedding
            )

    return torch.stack(
        embeddings
    )


print()
print("Creating material embeddings...")

text_features = (
    create_material_embeddings()
)

print("Material embeddings created.")


material_names = list(
    MATERIALS.keys()
)

print()
print(
    "Classes:",
    material_names
)


# ============================================================
# ARDUINO CONNECTION
# ============================================================

arduino = None

try:

    arduino = serial.Serial(
        SERIAL_PORT,
        BAUD_RATE,
        timeout=1
    )

    # Arduino resets when serial connection opens
    time.sleep(2)

    print()
    print(
        f"Arduino connected on {SERIAL_PORT}"
    )

except Exception as e:

    print()
    print(
        "WARNING: Arduino not connected."
    )

    print(e)

    print(
        "Running in simulation mode."
    )


# ============================================================
# SEND MATERIAL TO ARDUINO
# ============================================================

def send_to_arduino(material):

    global arduino

    # NEVER send NONE
    if material == "NONE":

        print(
            "NONE detected."
        )

        print(
            "Nothing sent to Arduino."
        )

        return


    if arduino is None:

        print(
            f"[SIMULATION] "
            f"Would send: {material}"
        )

        return


    try:

        message = (
            material +
            "\n"
        )

        arduino.write(
            message.encode(
                "utf-8"
            )
        )

        print(
            f"Sent to Arduino: "
            f"{material}"
        )

    except Exception as e:

        print(
            "Arduino communication error:",
            e
        )


# ============================================================
# RESET ARDUINO
# ============================================================

def reset_arduino():

    global arduino

    if arduino is None:

        return

    try:

        arduino.write(
            b"RESET\n"
        )

        print(
            "RESET sent to Arduino."
        )

    except Exception as e:

        print(
            "Reset error:",
            e
        )


# ============================================================
# CAMERA
# ============================================================

cap = cv2.VideoCapture(0)

cap.set(
    cv2.CAP_PROP_FRAME_WIDTH,
    1280
)

cap.set(
    cv2.CAP_PROP_FRAME_HEIGHT,
    720
)


if not cap.isOpened():

    raise RuntimeError(
        "Could not open webcam"
    )


print()
print("Webcam started.")


# ============================================================
# GLOBAL VARIABLES
# ============================================================

running = False

program_exit = False

current_material = "NONE"

current_confidence = 0.0

cycle_number = 0


# ============================================================
# CLASSIFY FRAME
# ============================================================

def classify_frame(frame):

    height, width = (
        frame.shape[:2]
    )


    # --------------------------------------------------------
    # ROI
    # --------------------------------------------------------

    roi_size = int(
        min(width, height)
        * ROI_SCALE
    )


    x1 = (
        width // 2
        - roi_size // 2
    )

    y1 = (
        height // 2
        - roi_size // 2
    )

    x2 = x1 + roi_size
    y2 = y1 + roi_size


    roi = frame[
        y1:y2,
        x1:x2
    ]


    # --------------------------------------------------------
    # BGR → RGB
    # --------------------------------------------------------

    rgb = cv2.cvtColor(
        roi,
        cv2.COLOR_BGR2RGB
    )


    pil_image = Image.fromarray(
        rgb
    )


    image = (
        preprocess(
            pil_image
        )
        .unsqueeze(0)
        .to(DEVICE)
    )


    # --------------------------------------------------------
    # CLIP
    # --------------------------------------------------------

    with torch.no_grad():

        image_features = (
            model.encode_image(
                image
            )
        )


        image_features = (
            image_features /
            image_features.norm(
                dim=-1,
                keepdim=True
            )
        )


        compatible_text_features = (
            text_features.to(
                dtype=image_features.dtype
            )
        )


        similarities = (
            image_features
            @ compatible_text_features.T
        )


        probabilities = (
            similarities * 100
        ).softmax(
            dim=-1
        )


    # --------------------------------------------------------
    # BEST CLASS
    # --------------------------------------------------------

    best_index = (
        probabilities[0]
        .argmax()
        .item()
    )


    material = (
        material_names[
            best_index
        ]
    )


    confidence = (
        probabilities[0][
            best_index
        ]
        .item()
    )


    return (
        material,
        confidence
    )


# ============================================================
# CLASSIFY FOR ONE SECOND
# ============================================================

def classify_one_second():

    frames = []

    start_time = time.time()


    # --------------------------------------------------------
    # Capture for 1 second
    # --------------------------------------------------------

    while (
        time.time()
        - start_time
        < CAPTURE_TIME
    ):

        if not running:

            break


        success, frame = (
            cap.read()
        )


        if success:

            frames.append(
                frame.copy()
            )


    # --------------------------------------------------------
    # No frames
    # --------------------------------------------------------

    if len(frames) == 0:

        return (
            "NONE",
            0.0
        )


    # --------------------------------------------------------
    # Limit number of frames
    # --------------------------------------------------------

    if (
        len(frames)
        > FRAMES_PER_CYCLE
    ):

        step = (
            len(frames)
            / FRAMES_PER_CYCLE
        )

        selected_frames = []

        for i in range(
            FRAMES_PER_CYCLE
        ):

            index = int(
                i * step
            )

            selected_frames.append(
                frames[index]
            )

        frames = (
            selected_frames
        )


    # --------------------------------------------------------
    # Classify frames
    # --------------------------------------------------------

    predictions = []

    for frame in frames:

        if not running:

            break


        material, confidence = (
            classify_frame(frame)
        )


        predictions.append(
            (
                material,
                confidence
            )
        )


    if len(predictions) == 0:

        return (
            "NONE",
            0.0
        )


    # ========================================================
    # AVERAGE PREDICTIONS
    # ========================================================

    scores = {}


    for material, confidence in predictions:

        if material not in scores:

            scores[material] = []


        scores[
            material
        ].append(
            confidence
        )


    averaged = {}


    for material, values in scores.items():

        averaged[
            material
        ] = sum(values) / len(values)


    # --------------------------------------------------------
    # Best result
    # --------------------------------------------------------

    best_material = max(
        averaged,
        key=averaged.get
    )


    best_confidence = (
        averaged[
            best_material
        ]
    )


    return (
        best_material,
        best_confidence
    )


# ============================================================
# CLASSIFICATION LOOP
# ============================================================

def classification_loop():

    global running
    global program_exit
    global current_material
    global current_confidence
    global cycle_number


    while not program_exit:


        # ----------------------------------------------------
        # WAIT FOR START
        # ----------------------------------------------------

        if not running:

            time.sleep(
                0.05
            )

            continue


        cycle_number += 1


        print()
        print(
            "===================================="
        )

        print(
            f"STARTING CYCLE {cycle_number}"
        )

        print(
            "Capturing for 1 second..."
        )

        print(
            "===================================="
        )


        # ----------------------------------------------------
        # CLASSIFY
        # ----------------------------------------------------

        material, confidence = (
            classify_one_second()
        )


        if not running:

            continue


        current_material = (
            material
        )

        current_confidence = (
            confidence
        )


        print()
        print(
            f"RESULT: {material}"
        )

        print(
            f"CONFIDENCE: "
            f"{confidence * 100:.2f}%"
        )


        # ====================================================
        # NONE
        # ====================================================

        if material == "NONE":

            print(
                "NO OBJECT DETECTED"
            )

            print(
                "Servo will not move."
            )

            time.sleep(
                0.2
            )

            continue


        # ====================================================
        # CONFIDENCE CHECK
        # ====================================================

        if (
            confidence
            < CONFIDENCE_THRESHOLD
        ):

            print(
                "LOW CONFIDENCE"
            )

            print(
                "Nothing sent to Arduino."
            )

            current_material = (
                "LOW CONFIDENCE"
            )

            time.sleep(
                0.2
            )

            continue


        # ====================================================
        # VALID MATERIAL
        # ====================================================

        print(
            f"VALID MATERIAL: "
            f"{material}"
        )


        # ====================================================
        # SEND TO ARDUINO
        # ====================================================

        send_to_arduino(
            material
        )


        # ====================================================
        # WAIT FOR SERVO SORTING
        # ====================================================

        print(
            "Waiting for servo sorting..."
        )

        time.sleep(
            2.0
        )


        print(
            "Ready for next object."
        )


        time.sleep(
            0.2
        )


# ============================================================
# START BUTTON
# ============================================================

def start_system():

    global running

    if not running:

        running = True

        status_label.config(
            text="RUNNING",
            fg="green"
        )

        print()
        print(
            "SYSTEM STARTED"
        )


# ============================================================
# STOP BUTTON
# ============================================================

def stop_system():

    global running
    global current_material
    global current_confidence

    running = False

    current_material = "NONE"

    current_confidence = 0.0

    status_label.config(
        text="STOPPED",
        fg="red"
    )

    print()
    print(
        "SYSTEM STOPPED"
    )


    # Return servo to zero
    reset_arduino()


# ============================================================
# CLOSE PROGRAM
# ============================================================

def close_program():

    global program_exit
    global running

    program_exit = True

    running = False


    print()
    print(
        "Closing program..."
    )


    # Return servo to zero
    reset_arduino()


    time.sleep(
        0.5
    )


    # Close Arduino
    if arduino is not None:

        try:

            arduino.close()

        except:

            pass


    # Close camera
    cap.release()


    cv2.destroyAllWindows()


    root.destroy()


# ============================================================
# UPDATE VIDEO
# ============================================================

def update_video():

    if program_exit:

        return


    success, frame = (
        cap.read()
    )


    if success:

        height, width = (
            frame.shape[:2]
        )


        # ----------------------------------------------------
        # ROI
        # ----------------------------------------------------

        roi_size = int(
            min(width, height)
            * ROI_SCALE
        )


        x1 = (
            width // 2
            - roi_size // 2
        )


        y1 = (
            height // 2
            - roi_size // 2
        )


        x2 = x1 + roi_size

        y2 = y1 + roi_size


        # ----------------------------------------------------
        # ROI BOX
        # ----------------------------------------------------

        cv2.rectangle(
            frame,
            (x1, y1),
            (x2, y2),
            (255, 255, 255),
            3
        )


        # ----------------------------------------------------
        # STATUS
        # ----------------------------------------------------

        if running:

            status_text = "RUNNING"

        else:

            status_text = "STOPPED"


        cv2.putText(
            frame,
            f"STATUS: {status_text}",
            (30, 40),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.9,
            (255, 255, 255),
            2
        )


        # ----------------------------------------------------
        # MATERIAL
        # ----------------------------------------------------

        cv2.putText(
            frame,
            f"MATERIAL: {current_material}",
            (30, 80),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.9,
            (255, 255, 255),
            2
        )


        # ----------------------------------------------------
        # CONFIDENCE
        # ----------------------------------------------------

        cv2.putText(
            frame,
            (
                f"CONFIDENCE: "
                f"{current_confidence * 100:.1f}%"
            ),
            (30, 120),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (255, 255, 255),
            2
        )


        # ----------------------------------------------------
        # CYCLE
        # ----------------------------------------------------

        cv2.putText(
            frame,
            f"CYCLE: {cycle_number}",
            (30, 155),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (255, 255, 255),
            2
        )


        # ----------------------------------------------------
        # INSTRUCTION
        # ----------------------------------------------------

        cv2.putText(
            frame,
            "Place one object inside the square",
            (30, height - 50),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (255, 255, 255),
            2
        )


        # ----------------------------------------------------
        # SHOW
        # ----------------------------------------------------

        cv2.imshow(
            "Material Detector",
            frame
        )


        # ----------------------------------------------------
        # Q TO QUIT
        # ----------------------------------------------------

        key = (
            cv2.waitKey(1)
            & 0xFF
        )


        if key == ord("q"):

            close_program()

            return


    root.after(
        20,
        update_video
    )


# ============================================================
# TKINTER GUI
# ============================================================

root = tk.Tk()

root.title(
    "Smart Waste Material Sorter"
)

root.geometry(
    "500x360"
)

root.resizable(
    False,
    False
)


# ============================================================
# TITLE
# ============================================================

title_label = tk.Label(
    root,
    text="SMART WASTE SORTER",
    font=("Arial", 20, "bold")
)

title_label.pack(
    pady=15
)


# ============================================================
# STATUS
# ============================================================

status_label = tk.Label(
    root,
    text="STOPPED",
    font=("Arial", 16, "bold"),
    fg="red"
)

status_label.pack(
    pady=5
)


# ============================================================
# MATERIAL
# ============================================================

material_label = tk.Label(
    root,
    text="NONE",
    font=("Arial", 24, "bold")
)

material_label.pack(
    pady=10
)


# ============================================================
# CONFIDENCE
# ============================================================

confidence_label = tk.Label(
    root,
    text="Confidence: 0%",
    font=("Arial", 13)
)

confidence_label.pack()


# ============================================================
# CYCLE
# ============================================================

cycle_label = tk.Label(
    root,
    text="Cycle: 0",
    font=("Arial", 12)
)

cycle_label.pack(
    pady=5
)


# ============================================================
# BUTTON FRAME
# ============================================================

button_frame = tk.Frame(
    root
)

button_frame.pack(
    pady=20
)


# ============================================================
# START BUTTON
# ============================================================

start_button = tk.Button(
    button_frame,
    text="START",
    font=("Arial", 14, "bold"),
    width=12,
    command=start_system
)

start_button.grid(
    row=0,
    column=0,
    padx=10
)


# ============================================================
# STOP BUTTON
# ============================================================

stop_button = tk.Button(
    button_frame,
    text="STOP",
    font=("Arial", 14, "bold"),
    width=12,
    command=stop_system
)

stop_button.grid(
    row=0,
    column=1,
    padx=10
)


# ============================================================
# START CLASSIFICATION THREAD
# ============================================================

classification_thread = Thread(
    target=classification_loop,
    daemon=True
)

classification_thread.start()


# ============================================================
# UPDATE VIDEO
# ============================================================

root.after(
    100,
    update_video
)


# ============================================================
# WINDOW CLOSE
# ============================================================

root.protocol(
    "WM_DELETE_WINDOW",
    close_program
)


# ============================================================
# START GUI
# ============================================================

root.mainloop()