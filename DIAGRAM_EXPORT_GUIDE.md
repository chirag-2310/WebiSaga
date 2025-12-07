# How to Export Diagrams for Presentation

This guide explains how to export the PlantUML diagrams from `DIAGRAMS.md` into images for your presentation.

## 🎨 Method 1: Using PlantUML Online Server (Recommended)

1. **Go to PlantUML Online Server**
   - Visit: http://www.plantuml.com/plantuml

2. **Copy Diagram Code**
   - Open `DIAGRAMS.md`
   - Find the diagram you want (e.g., Use Case Diagram)
   - Copy the code between the ` ```plantuml ` blocks (including @startuml and @enduml)

3. **Paste and Render**
   - Paste the code into PlantUML Online Server
   - The diagram will render automatically

4. **Export as Image**
   - Right-click on the rendered diagram
   - Select "Save image as..." or "Copy image"
   - Save as PNG or SVG

5. **Use in Presentation**
   - Insert the image into PowerPoint/Google Slides
   - Resize as needed

## 🖼️ Method 2: Using VS Code Extension

1. **Install Extension**
   - Install "PlantUML" extension by jebbs in VS Code
   - Also install Java (required for PlantUML)

2. **Preview Diagram**
   - Open `DIAGRAMS.md` in VS Code
   - Press `Alt+D` (or `Cmd+D` on Mac) to preview
   - Or right-click and select "Preview PlantUML"

3. **Export**
   - Right-click on the preview
   - Select "Export Current Diagram" → Choose format (PNG/SVG)
   - Or use the export button in the preview panel

## 📸 Method 3: Using Command Line

### Prerequisites:
- Java installed (JDK 8 or higher)
- PlantUML JAR file

### Steps:
1. **Download PlantUML**
   - Download `plantuml.jar` from: https://plantuml.com/download
   - Save to a convenient location

2. **Export Single Diagram**
   ```bash
   java -jar plantuml.jar -tpng diagram.puml
   ```

3. **Export All Diagrams from Markdown**
   ```bash
   java -jar plantuml.jar -tpng DIAGRAMS.md
   ```

### Option B: Draw.io (Recreate Manually)
1. Visit: https://app.diagrams.net
2. Create new diagram
3. Manually recreate the diagram for higher quality
4. Export as PNG/SVG

## 📋 Diagrams to Export

From `DIAGRAMS.md`, export these diagrams:

1. ✅ **Use Case Diagram** - Shows user interactions
2. ✅ **System Architecture Diagram** - Shows system layers
3. ✅ **Entity Relationship Diagram (ERD)** - Shows database structure
4. ✅ **User Flow Diagram - Reading** - Shows reading workflow
5. ✅ **Creator Workflow Diagram** - Shows publishing workflow
6. ✅ **Search & Discovery Flow** - Shows discovery process
7. ✅ **Component Hierarchy** - Shows React component structure
8. ✅ **Authentication Flow** - Shows login/auth process
9. ✅ **Data Flow Diagram** - Shows data movement

## 🎯 Tips for Better Diagrams

### For Presentations:
- **Use High Resolution**: Export as PNG at 300 DPI or SVG
- **Keep It Simple**: Remove unnecessary details for slides
- **Use Colors**: Add color coding for different layers/types
- **Add Labels**: Ensure all text is readable at presentation size
- **Test Size**: Make sure diagrams are readable from back of room

### Color Suggestions:
- **Frontend**: Blue shades
- **Backend**: Green shades
- **Database**: Orange/Yellow shades
- **User Actions**: Purple shades
- **System Components**: Gray shades

## 🔧 Quick Export Script

If you have Java installed, you can use PlantUML command line:

```bash
# Download plantuml.jar first
java -jar plantuml.jar -tpng -o diagrams/ DIAGRAMS.md
```

This will export all diagrams from the markdown file to the `diagrams/` folder.

## 📊 Recommended Slide Sizes

- **Full Slide**: 1920x1080 (16:9) or 1280x720
- **Half Slide**: 960x540
- **Quarter Slide**: 480x270

Export diagrams at 2x resolution for better quality when scaling down.

## 🎨 Diagram Customization

### Add Colors to PlantUML Code:
```plantuml
@startuml
!define PK_COLOR #FFE6E6
!define FK_COLOR #E6F3FF

entity "USERS" as Users PK_COLOR {
    * id : VARCHAR
}
@enduml
```

### Skin Parameters:
You can customize appearance using skinparam:
```plantuml
@startuml
skinparam backgroundColor #FFFFFF
skinparam defaultFontSize 12
skinparam defaultFontName Arial
@enduml
```

## 📝 Example: Exporting Use Case Diagram

1. Open `DIAGRAMS.md`
2. Find "Use Case Diagram" section
3. Copy the entire code block (from ```plantuml to ```)
4. Go to http://www.plantuml.com/plantuml
5. Paste code
6. Click "Submit" or wait for auto-render
7. Right-click the image → "Save image as..."
8. Save as "use-case-diagram.png"
9. Insert into slide 3 of your presentation

## ✅ Checklist

Before presentation:
- [ ] All diagrams exported as images
- [ ] Images are high resolution (300 DPI minimum)
- [ ] Diagrams are readable at presentation size
- [ ] Colors are consistent across diagrams
- [ ] All text labels are clear
- [ ] Diagrams are inserted into presentation slides
- [ ] Backup: Have diagrams in a folder ready

## 🚀 Quick Links

- **PlantUML Online Server**: http://www.plantuml.com/plantuml
- **PlantUML Documentation**: https://plantuml.com
- **PlantUML Download**: https://plantuml.com/download
- **VS Code PlantUML Extension**: Search "PlantUML" in VS Code extensions
- **Draw.io**: https://app.diagrams.net

## 💻 Installation for Command Line

### Windows:
1. Install Java from: https://www.java.com/download/
2. Download plantuml.jar from: https://plantuml.com/download
3. Add to PATH or use full path

### macOS:
```bash
brew install plantuml
```

### Linux:
```bash
sudo apt-get install plantuml  # Debian/Ubuntu
# or
sudo yum install plantuml      # CentOS/RHEL
```

---

**Pro Tip**: Export all diagrams at once using command line and organize them in a `diagrams/` folder for easy access during presentation preparation.

