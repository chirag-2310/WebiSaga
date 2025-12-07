# WebiSaga - System Diagrams & Use Cases

This document contains various diagrams for the WebiSaga project, including Use Case Diagrams, System Architecture, Entity Relationship Diagrams, and User Flow Diagrams.

---

## 📊 Use Case Diagram

```plantuml
@startuml Use Case Diagram
left to right direction

actor "User/Reader" as User
actor "Creator" as Creator
rectangle "WebiSaga System" {
    usecase "Browse Series" as UC1
    usecase "Search Content" as UC2
    usecase "Read Episodes" as UC3
    usecase "Subscribe to Series" as UC4
    usecase "Like Episodes" as UC5
    usecase "Comment on Episodes" as UC6
    usecase "View Rankings" as UC7
    usecase "Browse Categories" as UC8
    usecase "Manage Library" as UC9
    usecase "View Profile" as UC10
    usecase "Create Series" as UC11
    usecase "Upload Episodes" as UC12
    usecase "Manage Series" as UC13
    usecase "View Analytics" as UC14
    usecase "Publish Content" as UC15
    usecase "Display Content" as UC16
    usecase "Provide Search Results" as UC17
    usecase "Show Episodes" as UC18
    usecase "Update Library" as UC19
    usecase "Store Content" as UC20
}

User --> UC1
User --> UC2
User --> UC3
User --> UC4
User --> UC5
User --> UC6
User --> UC7
User --> UC8
User --> UC9
User --> UC10

Creator --> UC1
Creator --> UC2
Creator --> UC3
Creator --> UC4
Creator --> UC5
Creator --> UC6
Creator --> UC7
Creator --> UC8
Creator --> UC9
Creator --> UC10
Creator --> UC11
Creator --> UC12
Creator --> UC13
Creator --> UC14
Creator --> UC15

UC16 --> User
UC17 --> User
UC18 --> User
UC19 --> User
UC20 --> Creator

@enduml
```

---

## 🏗️ System Architecture Diagram

```plantuml
@startuml System Architecture
!define RECTANGLE class

package "Client Layer" {
    [React Frontend] as Frontend
    [Home Page] as Home
    [Discover Page] as Discover
    [Reader Page] as Reader
    [Library Page] as Library
    [Profile Page] as Profile
    [Publish Page] as Publish
    [Rankings Page] as Rankings
    [Categories Page] as Categories
    
    Frontend --> Home
    Frontend --> Discover
    Frontend --> Reader
    Frontend --> Library
    Frontend --> Profile
    Frontend --> Publish
    Frontend --> Rankings
    Frontend --> Categories
}

package "State Management" {
    [React Query] as Query
    [API Client] as APIClient
    [Cache Management] as Cache
}

package "Server Layer" {
    [Express.js Backend] as Backend
    [API Routes] as Routes
    [Static File Server] as Static
    [Session Management] as Session
}

database "Data Layer" {
    [PostgreSQL Database] as DB
    [Users Table] as Users
    [Series Table] as Series
    [Episodes Table] as Episodes
    [Subscriptions Table] as Subscriptions
    [Comments Table] as Comments
}

Frontend --> Query
Query --> APIClient
APIClient --> Cache
APIClient ..> Backend : HTTP/REST
Backend --> Routes
Backend --> Static
Backend --> Session
Routes --> DB
DB --> Users
DB --> Series
DB --> Episodes
DB --> Subscriptions
DB --> Comments

@enduml
```

---

## 🔗 Entity Relationship Diagram (ERD)

```plantuml
@startuml ERD
!define PK_COLOR #FFE6E6
!define FK_COLOR #E6F3FF

entity "USERS" as Users PK_COLOR {
    * id : VARCHAR <<PK>>
    --
    * username : TEXT <<UK>>
    * password : TEXT
    email : TEXT
    created_at : TIMESTAMP
}

entity "SERIES" as Series PK_COLOR {
    * id : VARCHAR <<PK>>
    --
    * title : TEXT
    cover_image_url : TEXT
    description : TEXT
    * author_id : VARCHAR <<FK>>
    rating : DECIMAL(3,1)
    views : BIGINT
    likes : BIGINT
    subscribers : BIGINT
    status : VARCHAR
    is_original : BOOLEAN
    is_canvas : BOOLEAN
    created_at : TIMESTAMP
}

entity "EPISODES" as Episodes PK_COLOR {
    * id : VARCHAR <<PK>>
    --
    * series_id : VARCHAR <<FK>>
    * title : TEXT
    * episode_number : INTEGER
    release_date : TIMESTAMP
    likes : INTEGER
    comments_count : INTEGER
    thumbnail_url : TEXT
    created_at : TIMESTAMP
}

entity "SUBSCRIPTIONS" as Subscriptions PK_COLOR {
    * id : VARCHAR <<PK>>
    --
    * user_id : VARCHAR <<FK>>
    * series_id : VARCHAR <<FK>>
    subscribed_at : TIMESTAMP
}

entity "COMMENTS" as Comments PK_COLOR {
    * id : VARCHAR <<PK>>
    --
    * episode_id : VARCHAR <<FK>>
    * user_id : VARCHAR <<FK>>
    * content : TEXT
    likes : INTEGER
    created_at : TIMESTAMP
}

entity "GENRES" as Genres PK_COLOR {
    * id : VARCHAR <<PK>>
    --
    * name : TEXT <<UK>>
    description : TEXT
}

entity "SERIES_GENRES" as SeriesGenres PK_COLOR {
    * series_id : VARCHAR <<FK>>
    * genre_id : VARCHAR <<FK>>
}

Users ||--o{ Series : creates
Users ||--o{ Subscriptions : has
Users ||--o{ Comments : writes
Series ||--o{ Episodes : contains
Series ||--o{ Subscriptions : receives
Series }o--o{ Genres : "has (via SeriesGenres)"
Episodes ||--o{ Comments : has
SeriesGenres }o--|| Series
SeriesGenres }o--|| Genres

@enduml
```

---

## 🔄 User Flow Diagram - Reading a Series

```plantuml
@startuml Reading Flow
start
:User Opens App;
:Home Page;
if (Browse or Search?) then (Browse)
    :Discover Page;
else (Search)
    :Search Results;
endif
:Select Series;
:Series Detail Page;
if (View Info or Read?) then (Read)
    :Select Episode;
elseif (Subscribe) then
    :Subscribe to Series;
    :Add to Library;
    stop
else (View Stats)
    :View Statistics;
    :Select Episode;
endif
:Reader Page;
:Read Episode Content;
if (Interact?) then (Like)
    :Like Episode;
    :Reader Page;
elseif (Comment) then
    :Add Comment;
    :Reader Page;
elseif (Share) then
    :Share Episode;
    :Reader Page;
elseif (Next) then
    :Next Episode;
    :Reader Page;
else (Previous)
    :Previous Episode;
    :Reader Page;
endif
stop

@enduml
```

---

## 🎨 Creator Workflow Diagram

```plantuml
@startuml Creator Workflow
start
:Creator Logs In;
:Creator Dashboard;
if (Choose Action?) then (Create New)
    :Create New Series;
    :Fill Series Form;
    :Upload Cover Image;
    :Select Genres;
    :Write Description;
    :Publish Series;
    :Series Created;
    :Upload First Episode;
elseif (Manage Existing) then
    :Manage Series;
    :Select Series;
    if (Options?) then (Upload Episode)
        :Upload Episode;
    elseif (Edit Info) then
        :Edit Series Info;
        :Creator Dashboard;
        stop
    else (View Stats)
        :View Analytics;
        :Creator Dashboard;
        stop
    endif
else (View Analytics)
    :View Analytics;
    :Creator Dashboard;
    stop
endif
:Fill Episode Form;
:Upload Panels/Images;
:Set Episode Number;
:Publish Episode;
:Episode Published;
:Creator Dashboard;
stop

@enduml
```

---

## 🔍 Search & Discovery Flow

```plantuml
@startuml Discovery Flow
start
:User Wants to Discover;
:Discover Page;
if (Discovery Method?) then (Search)
    :Enter Search Query;
    :Search Results;
elseif (Filter) then
    :Select Genre Filters;
    :Filtered Results;
elseif (Browse) then
    :Browse Categories;
    :Category Results;
else (Rankings)
    :View Rankings;
    :Ranking List;
endif
if (Apply Additional Filters?) then (Yes)
    :Select More Filters;
    :Choose Sort Option;
else (No)
endif
:Display Results;
:User Selects Series;
:Series Detail Page;
stop

@enduml
```

---

## 📱 Component Hierarchy Diagram

```plantuml
@startuml Component Hierarchy
package "App" {
    [App Component] as App
    [Router] as Router
    [Layout Component] as Layout
}

package "Navigation" {
    [Top Navigation Bar] as NavBar
    [Bottom Tab Bar - Mobile] as TabBar
}

package "Pages" {
    [Home Page] as Home
    [Discover Page] as Discover
    [Reader Page] as Reader
    [Library Page] as Library
    [Profile Page] as Profile
    [Publish Page] as Publish
    [Rankings Page] as Rankings
    [Categories Page] as Categories
    [Series Detail Page] as SeriesDetail
}

package "Home Components" {
    [Hero Banner] as HeroBanner
    [Trending Section] as TrendingSection
    [Daily Schedule] as DailySchedule
    [Canvas Section] as CanvasSection
}

package "Discover Components" {
    [Search Bar] as SearchBar
    [Genre Filters] as GenreFilters
    [Sort Dropdown] as SortDropdown
    [Results Grid] as ResultsGrid
}

package "Reader Components" {
    [Episode Header] as EpisodeHeader
    [Episode Content] as EpisodeContent
    [Navigation Buttons] as NavigationButtons
    [Comments Section] as CommentsSection
}

package "Series Components" {
    [Series Information] as SeriesInfo
    [Episode List] as EpisodeList
    [Action Buttons] as ActionButtons
    [Episode Card] as EpisodeCard
}

package "Shared Components" {
    [Series Card Component] as SeriesCard
}

App --> Router
Router --> Layout
Layout --> NavBar
Layout --> TabBar
Layout --> Home
Layout --> Discover
Layout --> Reader
Layout --> Library
Layout --> Profile
Layout --> Publish
Layout --> Rankings
Layout --> Categories
Layout --> SeriesDetail

Home --> HeroBanner
Home --> TrendingSection
Home --> DailySchedule
Home --> CanvasSection
Home --> SeriesCard
TrendingSection --> SeriesCard
DailySchedule --> SeriesCard
CanvasSection --> SeriesCard

Discover --> SearchBar
Discover --> GenreFilters
Discover --> SortDropdown
Discover --> ResultsGrid
ResultsGrid --> SeriesCard

Reader --> EpisodeHeader
Reader --> EpisodeContent
Reader --> NavigationButtons
Reader --> CommentsSection

SeriesDetail --> SeriesInfo
SeriesDetail --> EpisodeList
SeriesDetail --> ActionButtons
EpisodeList --> EpisodeCard

@enduml
```

---

## 🔐 Authentication & Authorization Flow

```plantuml
@startuml Authentication Flow
start
:User Visits App;
if (Authenticated?) then (No)
    :Guest Access;
    :Limited Features;
    :Browse Series;
    :Read Episodes;
    :Prompt to Login;
    :Login Page;
    :Enter Credentials;
    if (Validate Credentials?) then (Invalid)
        :Show Error;
        :Login Page;
    else (Valid)
        :Create Session;
    endif
else (Yes)
endif
:User Access;
:Full Features;
:All Guest Features;
:Subscribe to Series;
:Comment on Episodes;
:Manage Library;
if (Is Creator?) then (Yes)
    :Creator Features;
    :Create Series;
    :Upload Episodes;
    :View Analytics;
    :Manage Content;
else (No)
    :End User Features;
endif
stop

@enduml
```

---

## 📊 Data Flow Diagram

```plantuml
@startuml Data Flow
package "Frontend" {
    [User Interface] as UI
    [React State] as State
    [React Query] as Query
}

package "API Layer" {
    [Express API] as API
    [API Routes] as Routes
    [Middleware] as Middleware
}

package "Business Logic" {
    [Storage Interface] as Storage
    [Data Validation] as Validation
}

database "Database" {
    [PostgreSQL] as DB
}

UI --> State
State --> Query
Query ..> API : HTTP Request
API --> Middleware
Middleware --> Routes
Routes --> Validation
Validation --> Storage
Storage ..> DB : Query
DB ..> Storage : Response
Storage --> Routes : Data
Routes --> API : JSON Response
API ..> Query : HTTP Response
Query --> State
State --> UI

@enduml
```

---

## 🎯 Use Case Descriptions

### UC-1: Browse and Discover Series
**Actor**: User/Reader  
**Precondition**: User has access to the application  
**Main Flow**:
1. User opens the application
2. System displays Home page with featured content
3. User can browse Trending, Popular, or Daily Schedule sections
4. User can navigate to Discover page
5. User can search or filter by genre
6. System displays matching series
7. User selects a series to view details

**Postcondition**: User views series details

---

### UC-2: Read an Episode
**Actor**: User/Reader  
**Precondition**: User has selected a series  
**Main Flow**:
1. User navigates to Series Detail page
2. System displays list of episodes
3. User selects an episode
4. System loads Reader page
5. User reads episode content
6. User can navigate to next/previous episode
7. User can like or comment on episode

**Postcondition**: User has read the episode

---

### UC-3: Subscribe to Series
**Actor**: Authenticated User  
**Precondition**: User is logged in and viewing a series  
**Main Flow**:
1. User views Series Detail page
2. User clicks Subscribe button
3. System adds series to user's subscriptions
4. System updates subscription count
5. Series appears in user's Library

**Postcondition**: User is subscribed to the series

---

### UC-4: Create and Publish Series
**Actor**: Creator  
**Precondition**: User is logged in as a creator  
**Main Flow**:
1. Creator navigates to Publish page
2. Creator clicks "Create New Series"
3. Creator fills in series information (title, description, genres)
4. Creator uploads cover image
5. Creator publishes series
6. System creates series and displays it in Creator Dashboard
7. Creator can now upload episodes

**Postcondition**: New series is created and visible

---

### UC-5: Upload Episode
**Actor**: Creator  
**Precondition**: Creator has at least one published series  
**Main Flow**:
1. Creator navigates to Publish page
2. Creator selects a series
3. Creator clicks "Upload Episode"
4. Creator enters episode details (title, number)
5. Creator uploads episode panels/images
6. Creator publishes episode
7. System adds episode to series
8. Episode becomes available to readers

**Postcondition**: New episode is published

---

## 📝 Notes on Diagrams

- All diagrams use **PlantUML** syntax and can be rendered in:
  - VS Code with PlantUML extension
  - Online PlantUML servers (plantuml.com, plantuml.com/plantuml)
  - IntelliJ IDEA / PyCharm with PlantUML plugin
  - Command-line tool (requires Java)
  - Documentation tools (Sphinx, MkDocs with PlantUML plugin)

- For presentations, you can:
  1. Export diagrams as images from plantuml.com/plantuml
  2. Use VS Code PlantUML extension to export as PNG/SVG
  3. Use command-line: `java -jar plantuml.jar -tpng diagram.puml`
  4. Include in PowerPoint/Google Slides
  5. Print for physical presentation

### How to Render PlantUML Diagrams:

#### Method 1: Online (Easiest)
1. Go to: http://www.plantuml.com/plantuml
2. Copy the PlantUML code (between ```plantuml and ```)
3. Paste into the editor
4. Click "Submit" to render
5. Right-click image to save

#### Method 2: VS Code Extension
1. Install "PlantUML" extension in VS Code
2. Open the .md file
3. Press `Alt+D` to preview
4. Right-click preview to export as image

#### Method 3: Command Line
1. Install Java
2. Download plantuml.jar from plantuml.com
3. Run: `java -jar plantuml.jar -tpng DIAGRAMS.md`

---

*These diagrams provide a comprehensive visual representation of the WebiSaga system architecture, user flows, and use cases for academic presentation purposes.*

