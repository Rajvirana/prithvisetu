# 🔧 Troubleshooting Guide

## Issue: White Page on Home Model

### ✅ FIXED! Here's what was done:

1. **Dependencies Issue**: All 3D and routing libraries are now properly installed
2. **Data Issue**: Page now shows sample data if accessed directly
3. **Banner Added**: Blue banner shows when using sample data

---

## 🎯 How to Test Now

### Method 1: Direct Access (Sample Data)
1. Go to: **http://localhost:5174/home-model**
2. You'll see a **blue banner** saying "Viewing Sample Data"
3. The page will show a sample 2 BHK home with smart gadgets
4. Click "Fill Questionnaire" button to customize

### Method 2: Full Flow (Personalized)
1. Go to: **http://localhost:5174/**
2. Click **"Protect Our Planet"** card (first card with leaf icon)
3. Answer all 6 questions
4. Auto-redirected to your personalized home model

---

## 🐛 If Still Seeing White Page

### Step 1: Clear Browser Cache
```
Chrome/Edge: Ctrl+Shift+Delete (Cmd+Shift+Delete on Mac)
Firefox: Ctrl+Shift+Delete
Safari: Cmd+Option+E
```

### Step 2: Hard Refresh
```
Chrome/Firefox: Ctrl+Shift+R (Cmd+Shift+R on Mac)
Safari: Cmd+Option+R
```

### Step 3: Check Browser Console
1. Press `F12` or `Ctrl+Shift+I`
2. Click "Console" tab
3. Look for any RED errors
4. Share errors if any

### Step 4: Restart Dev Server
```bash
# Stop the server (Ctrl+C)
# Then restart:
cd /Users/parikshitrana/setu
npm run dev
```

---

## 📊 What You Should See

### On Sample Data Page:
```
✅ Blue banner at top: "Viewing Sample Data"
✅ Back to Home button
✅ 4 summary cards (Home Type, Smart Level, Residents, Gadgets)
✅ 3D home visualization (interactive, can rotate)
✅ Gadget status indicators below 3D model
✅ Energy Goals section (6-8 colorful cards)
✅ Gamification section (points, badges, tasks)
```

### Sample Data Used:
- **Home Type**: 2 BHK
- **Smart Level**: Semi Smart
- **Gadgets**: Smart Lights, Smart AC, Smart Plugs
- **Residents**: 4 people
- **Appliances**: AC, Fridge, Washing Machine

---

## 🎨 3D Model Controls

Once the page loads:
- **Drag**: Rotate the model
- **Scroll**: Zoom in/out
- **Right-click + Drag**: Pan around

---

## ⚠️ Common Issues & Fixes

### Issue: "react-router-dom not found"
**Fix**: Already resolved! Dependencies installed.

### Issue: 3D model not showing
**Possible causes**:
1. WebGL not enabled in browser
   - Check: chrome://gpu/
   - Enable hardware acceleration
2. Browser doesn't support WebGL
   - Try Chrome, Firefox, or Edge (latest)
3. GPU drivers outdated
   - Update graphics drivers

### Issue: Canvas error
**Fix**: The Canvas component needs proper context.
This is now handled correctly in House3DModel.jsx

### Issue: Blank white screen, no errors
**Causes**:
1. JavaScript disabled (unlikely)
2. Ad blocker interfering
3. Browser extension conflict

**Fix**: Try in Incognito/Private mode

---

## 🔍 Quick Checks

### Verify Dependencies
```bash
npm list react-router-dom @react-three/fiber @react-three/drei three
```
Should show all installed ✅

### Verify Files Exist
```bash
ls src/pages/HomeModel.jsx
ls src/components/House3DModel.jsx
ls src/context/HomeContext.jsx
```
All should exist ✅

### Check Dev Server
Server should show:
```
➜  Local:   http://localhost:5174/
```

---

## 💡 Testing Tips

### Test Different Routes
1. **/** - Homepage (should work)
2. **/smart-home-questions** - Questionnaire (should work)
3. **/home-model** - Dashboard (should now work with sample data!)

### Test 3D Rendering
1. Can you see a 3D grid?
2. Can you see rooms (walls and floors)?
3. Can you drag to rotate?
4. Do you see gadget icons inside rooms?

---

## 🚨 Emergency: Start Fresh

If nothing works:

```bash
# Stop dev server (Ctrl+C)

# Clear all caches and reinstall
rm -rf node_modules
rm package-lock.json
npm install

# Restart
npm run dev
```

---

## 📞 Debug Info to Collect

If still having issues, collect this info:

1. **Browser & Version**: (e.g., Chrome 120)
2. **OS**: (e.g., macOS 14, Windows 11)
3. **Console Errors**: (copy from F12 Console)
4. **What you see**: (describe or screenshot)
5. **Which route**: (/, /smart-home-questions, or /home-model)

---

## ✅ Success Indicators

You'll know it's working when you see:

1. ✅ Page loads (not white)
2. ✅ 3D grid visible
3. ✅ Rooms visible (beige walls, brown floor)
4. ✅ Can rotate with mouse
5. ✅ Cards below show data
6. ✅ No console errors

---

## 🎉 Final Notes

- The page now uses **sample data by default** so you can test immediately
- The **blue banner** will guide you to fill the real questionnaire
- All 3D elements should load within **2-3 seconds**
- If it takes longer, check your GPU/graphics settings

---

**Still stuck? Check the browser console (F12) for specific error messages!**

Made with 💚 for PrithviSetu


