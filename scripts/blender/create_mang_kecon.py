
import bpy
import math
import mathutils

# ==========================================
# MANG KEcon - VOXEL CHARACTER
# Blender 5.3
# ==========================================

# Bersihkan scene
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

# Folder penyimpanan
ROOT = r"C:\Users\Lenovo\Projects\animasi3D-mangkecon"

# ------------------------------------------
# MATERIAL
# ------------------------------------------

def make_material(name, color):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    return mat

skin = make_material("MK_Skin", (0.55, 0.32, 0.19))
hair = make_material("MK_Black_Hair", (0.025, 0.018, 0.014))
batik = make_material("MK_Batik_Dark_Brown", (0.16, 0.065, 0.025))
gold = make_material("MK_Batik_Gold", (0.85, 0.55, 0.18))
shirt = make_material("MK_Grey_Shirt", (0.34, 0.36, 0.35))
vest = make_material("MK_Olive_Vest", (0.24, 0.23, 0.12))
vest_dark = make_material("MK_Vest_Details", (0.12, 0.13, 0.075))
shorts = make_material("MK_Dark_Shorts", (0.075, 0.075, 0.07))
sandals = make_material("MK_Brown_Sandals", (0.22, 0.09, 0.035))
white = make_material("MK_Eye_White", (0.9, 0.85, 0.72))
black = make_material("MK_Eye_Black", (0.012, 0.009, 0.007))

# ------------------------------------------
# OBJECT CREATOR
# ------------------------------------------

def cube(name, location, scale, material):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = scale
    bpy.ops.object.transform_apply(
        location=False, rotation=False, scale=True
    )

    if material:
        obj.data.materials.append(material)

    return obj

# ------------------------------------------
# HEAD
# ------------------------------------------

cube("MK_Head", (0, 0, 2.45), (0.85, 0.68, 0.82), skin)

# Rambut bagian atas dan belakang
cube("MK_Hair_Top", (0, 0.015, 2.88), (0.89, 0.71, 0.20), hair)
cube("MK_Hair_Back", (0, 0.29, 2.55), (0.84, 0.17, 0.65), hair)

# Rambut samping
cube("MK_Hair_Left", (-0.42, 0.02, 2.65), (0.10, 0.67, 0.42), hair)
cube("MK_Hair_Right", (0.42, 0.02, 2.65), (0.10, 0.67, 0.42), hair)

# Ikat kepala batik
cube("MK_Batik_Band", (0, -0.355, 2.78), (0.87, 0.09, 0.17), batik)
cube("MK_Batik_Side", (-0.445, 0.0, 2.78), (0.07, 0.65, 0.17), batik)

# Motif batik sederhana
for x in [-0.30, -0.15, 0, 0.15, 0.30]:
    cube(
        "MK_Batik_Pattern",
        (x, -0.407, 2.78),
        (0.055, 0.015, 0.055),
        gold
    )

# ------------------------------------------
# FACE
# ------------------------------------------

for x in [-0.19, 0.19]:
    cube("MK_Eye_White", (x, -0.349, 2.48), (0.12, 0.035, 0.13), white)
    cube("MK_Eye_Pupil", (x, -0.372, 2.48), (0.055, 0.025, 0.075), black)

# Kumis
cube("MK_Moustache_Left", (-0.105, -0.378, 2.29),
     (0.20, 0.045, 0.075), hair)
cube("MK_Moustache_Right", (0.105, -0.378, 2.29),
     (0.20, 0.045, 0.075), hair)

# Mulut
cube("MK_Mouth", (0, -0.379, 2.20), (0.12, 0.025, 0.025), black)

# ------------------------------------------
# BODY
# ------------------------------------------

cube("MK_Shirt_Torso", (0, 0, 1.62), (0.68, 0.42, 0.85), shirt)

# Rompi kiri dan kanan
cube("MK_Vest_Left", (-0.235, -0.225, 1.65),
     (0.22, 0.08, 0.75), vest)
cube("MK_Vest_Right", (0.235, -0.225, 1.65),
     (0.22, 0.08, 0.75), vest)

# Detail saku rompi
for x in [-0.23, 0.23]:
    cube("MK_Vest_Pocket", (x, -0.275, 1.48),
         (0.14, 0.035, 0.15), vest_dark)

# ------------------------------------------
# ARMS
# ------------------------------------------

for side, x in [("L", -0.49), ("R", 0.49)]:
    cube(
        f"MK_Shirt_Sleeve_{side}",
        (x, 0, 1.89),
        (0.27, 0.40, 0.34),
        shirt
    )

    cube(
        f"MK_Arm_{side}",
        (x, -0.015, 1.52),
        (0.19, 0.25, 0.48),
        skin
    )

    cube(
        f"MK_Hand_{side}",
        (x, -0.015, 1.24),
        (0.21, 0.24, 0.18),
        skin
    )

# ------------------------------------------
# SHORTS
# ------------------------------------------

cube("MK_Shorts_Main", (0, 0, 0.99),
     (0.66, 0.40, 0.40), shorts)

# ------------------------------------------
# LEGS
# ------------------------------------------

for side, x in [("L", -0.18), ("R", 0.18)]:
    cube(
        f"MK_Leg_{side}",
        (x, 0, 0.55),
        (0.25, 0.31, 0.58),
        skin
    )

    cube(
        f"MK_Sandal_{side}",
        (x, -0.075, 0.16),
        (0.32, 0.48, 0.13),
        sandals
    )

# ------------------------------------------
# FLOOR
# ------------------------------------------

floor_mat = make_material("MK_Floor", (0.28, 0.20, 0.12))
cube("MK_Ground", (0, 0, 0.025), (200, 200, 0.05), floor_mat)

# ------------------------------------------
# LIGHTING
# ------------------------------------------

bpy.ops.object.light_add(type='AREA', location=(4, -6, 7))
light = bpy.context.object
light.name = "MK_Key_Light"
light.data.energy = 850
light.data.shape = 'DISK'
light.data.size = 5

# ------------------------------------------
# CAMERA
# ------------------------------------------

bpy.ops.object.camera_add(location=(4, -8, 4))
camera = bpy.context.object
camera.name = "MK_Camera"

direction = mathutils.Vector((0, 0, 1.55)) - camera.location
camera.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
camera.data.type = 'ORTHO'
camera.data.ortho_scale = 5.2

scene = bpy.context.scene
scene.camera = camera

# ------------------------------------------
# RENDER SETTINGS
# ------------------------------------------

scene.render.engine = 'BLENDER_EEVEE'
scene.render.resolution_x = 1920
scene.render.resolution_y = 1080
scene.render.resolution_percentage = 100

scene.render.image_settings.file_format = 'PNG'

# Warna latar
scene.world.color = (0.12, 0.12, 0.12)

# ------------------------------------------
# SAVE PROJECT
# ------------------------------------------

output = ROOT + r"\blender\characters\mang_kecon_model_v001.blend"

bpy.ops.wm.save_as_mainfile(filepath=output)

print("===================================")
print("MANG KEcon MODEL BERHASIL DIBUAT")
print(output)
print("===================================")
