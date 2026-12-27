import { useState } from "react"

const LOGOS = {
  smit: {
    label: "SIT",
    title: "Saylani IT Training (Hyderabad)",
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNjIDA4tqWBzDhtIGpV8MPchLIWtKZoIul5tFgiZc1JkoYgEuR3nl-Qoc&s=10",
    btnClass: "btn-smit"
  },
  college: {
    label: "College",
    title: "Kohsar Degree College (Latifabad, Hyderabad)",
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqzdC2yoUt61NbXve7OkEvvPx1ltsseqlkZ--S4FNKLA&s=10",
    btnClass: "btn-college"
  },
  university: {
    label: "University",
    title: "University of Sindh (Jamshoro)",
    url: "https://sindhsuperiorservices.online/sindh-university-logo.jpeg",
    btnClass: "btn-university"
  }
}

const UserList = () => {
  const [user, setUser] = useState(["Asad", "Humaira"])
  const [name, setName] = useState("")
  const [selectedLogo, setSelectedLogo] = useState("")

  const addUser = () => {
    const trimmed = name.trim()
    if (trimmed === "") return
    setUser([trimmed, ...user])
    setName("")
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addUser()
    }
  }

  const activeLogo = selectedLogo ? LOGOS[selectedLogo] : null

  return (
    <section className="user-list-wrapper">
      <header className="app-header">
        <span className="eyebrow">Hyderabad Institutes</span>
        <h1 className="app-title">User List &amp; Logo Viewer</h1>
        <p className="app-subtitle">
          Select an institute logo below and add students to the list.
        </p>
      </header>

      {/* 1. Logo Preview Card (Image above, buttons below) */}
      <div className="card logo-card">
        <div className="logo-stage">
          {activeLogo ? (
            <>
              <div className="logo-frame">
                <img
                  src={activeLogo.url}
                  alt={activeLogo.title}
                  className="logo-image"
                  style={
                    selectedLogo === "university"
                      ? {
                          borderRadius: "50%",
                          clipPath: "circle(48% at 50% 50%)",
                          transform: "scale(1.06)",
                          mixBlendMode: "normal"
                        }
                      : undefined
                  }
                />
              </div>
              <p className="logo-title">{activeLogo.title}</p>
            </>
          ) : (
            <div className="logo-placeholder">
              <div className="placeholder-icon" aria-hidden="true">
                &#127891;
              </div>
              <p>Click a button below to view the institute logo</p>
            </div>
          )}
        </div>

        {/* 3 Colored Buttons */}
        <div className="logo-buttons">
          {Object.entries(LOGOS).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedLogo(key)}
              className={`inst-btn ${item.btnClass} ${selectedLogo === key ? "is-active" : ""}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Input & Add Student Row */}
      <div className="card input-card">
        <div className="input-row">
          <input
            type="text"
            className="student-input"
            placeholder="Enter student name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button type="button" className="add-btn" onClick={addUser}>
            Add Student
          </button>
        </div>
      </div>

      {/* 3. User List Card */}
      <div className="card list-card">
        <div className="list-header">
          <h2 className="list-heading">User List</h2>
          <span className="count-badge">{user.length} Students</span>
        </div>

        <ul className="student-list">
          {user.map((v, i) => {
            const isLong = v.trim().length > 6
            return (
              <li
                key={`${v}-${i}`}
                className={`student-item ${isLong ? "is-long" : "is-short"}`}
              >
                <span className="student-dot" aria-hidden="true" />
                <span className="student-text">Student name : {v}</span>
                <span className="length-tag">{v.trim().length} chars</span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default UserList
