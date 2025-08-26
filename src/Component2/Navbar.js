import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div>
      
      <nav class="navbar navbar-expand-lg navbar-light bg-light">
  <Link class="navbar-brand" to="#">Navbar</Link>
  <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent">
    <span class="navbar-toggler-icon"></span>
  </button>
  <div class="collapse navbar-collapse" id="navbarSupportedContent">
    <ul class="navbar-nav mr-auto">
      <li class="nav-item active">
        <Link class="nav-link" to="#">Home</Link>
      </li>
      <li class="nav-item">
        <Link class="nav-link" to="#">Link</Link>
      </li>
      <li class="nav-item dropdown">
        <a class="nav-link dropdown-toggle" to="#" id="navbarDropdown" data-toggle="dropdown">
          Dropdown
        </a>
        <div class="dropdown-menu">
          <a class="dropdown-item" to="#">Action</a>
          <a class="dropdown-item" to="#">Another action</a>
        </div>
      </li>
    </ul>
  </div>
</nav>

    </div>
  )
}
