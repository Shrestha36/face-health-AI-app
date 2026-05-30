import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.preprocessing.image import ImageDataGenerator
import os

# ── 1. Settings ────────────────────────────────────────────
IMG_SIZE    = (224, 224)   # input size MobileNetV2 expects
BATCH_SIZE  = 16           # images processed at once
EPOCHS      = 10           # how many training rounds
DATA_DIR    = 'dataset/'   # your training images folder

# ── 2. Load and augment training images ────────────────────
# ImageDataGenerator automatically:
#   - reads images from subfolders (each subfolder = one class)
#   - flips/rotates images to create more training variety
datagen = ImageDataGenerator(
    rescale=1./255,        # normalise pixel values 0-1
    horizontal_flip=True,
    rotation_range=15,
    zoom_range=0.1
)

train_data = datagen.flow_from_directory(
    DATA_DIR,
    target_size=IMG_SIZE,
    batch_size=BATCH_SIZE
)

# Class names come from folder names automatically
CLASS_NAMES = list(train_data.class_indices.keys())
print(f"Conditions to detect: {CLASS_NAMES}")

# ── 3. Build the model ─────────────────────────────────────
# Load MobileNetV2 pre-trained on ImageNet
# include_top=False means we remove their last layer
base_model = MobileNetV2(
    input_shape=(*IMG_SIZE, 3),
    include_top=False,
    weights='imagenet'
)
base_model.trainable = False  # freeze — don't change Google's weights

# Add our own classification layers on top
model = models.Sequential([
    base_model,
    layers.GlobalAveragePooling2D(),
    layers.Dense(128, activation='relu'),
    layers.Dropout(0.3),                         # reduces overfitting
    layers.Dense(len(CLASS_NAMES), activation='softmax')  # one output per condition
])

model.compile(
    optimizer='adam',
    loss='categorical_crossentropy',
    metrics=['accuracy']
)

model.summary()  # prints the model structure

# ── 4. Train the model ─────────────────────────────────────
print("\nTraining started...")
history = model.fit(
    train_data,
    epochs=EPOCHS
)

# ── 5. Save the model ──────────────────────────────────────
model.save('face_health_model.h5')
print("\nModel saved as face_health_model.h5")

# Save class names so Flask knows what each output means
import json
with open('class_names.json', 'w') as f:
    json.dump(CLASS_NAMES, f)
print(f"Classes saved: {CLASS_NAMES}")