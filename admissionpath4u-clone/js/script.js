const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("nav-open");
    if (nav.classList.contains("nav-open")) {
      nav.style.display = "flex";
      nav.style.flexDirection = "column";
      nav.style.gap = "12px";
      nav.style.position = "absolute";
      nav.style.right = "4%";
      nav.style.top = "72px";
      nav.style.background = "#fff";
      nav.style.padding = "16px";
      nav.style.borderRadius = "12px";
      nav.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
    } else {
      nav.removeAttribute("style");
    }
  });
}

const stateInput = document.getElementById("stateSearch");
const typeFilter = document.getElementById("typeFilter");
const courseFilter = document.getElementById("courseFilter");
const clearFilters = document.getElementById("clearFilters");

const normalize = (value) => value.toLowerCase().trim();

const applyUniversityFilters = () => {
  if (!stateInput || !typeFilter || !courseFilter) {
    return;
  }

  const stateQuery = normalize(stateInput.value);
  const typeQuery = typeFilter.value;
  const courseQuery = courseFilter.value;

  const stateBlocks = document.querySelectorAll(".state-block");
  stateBlocks.forEach((block) => {
    const stateTitle = normalize(
      block.querySelector("h3")?.textContent || ""
    );
    let visibleCount = 0;

    block.querySelectorAll(".card.university").forEach((card) => {
      const cardType = card.dataset.type || "";
      const cardCourses = (card.dataset.courses || "").split("|");

      const matchesState =
        !stateQuery || stateTitle.includes(stateQuery);
      const matchesType =
        typeQuery === "all" || cardType === typeQuery;
      const matchesCourse =
        courseQuery === "all" || cardCourses.includes(courseQuery);

      const shouldShow = matchesState && matchesType && matchesCourse;
      card.style.display = shouldShow ? "" : "none";
      if (shouldShow) {
        visibleCount += 1;
      }
    });

    block.style.display = visibleCount > 0 ? "" : "none";
  });
};

if (stateInput && typeFilter && courseFilter) {
  stateInput.addEventListener("input", applyUniversityFilters);
  typeFilter.addEventListener("change", applyUniversityFilters);
  courseFilter.addEventListener("change", applyUniversityFilters);
}

if (clearFilters) {
  clearFilters.addEventListener("click", () => {
    if (stateInput) stateInput.value = "";
    if (typeFilter) typeFilter.value = "all";
    if (courseFilter) courseFilter.value = "all";
    applyUniversityFilters();
  });
}

const callbackForm = document.getElementById("callbackForm");
if (callbackForm) {
  const showFieldError = (field, message) => {
    if (!field) return;
    field.classList.add("input-error");
    let errorEl = field.parentElement?.querySelector(".error-text");
    if (!errorEl) {
      errorEl = document.createElement("div");
      errorEl.className = "error-text";
      field.parentElement?.appendChild(errorEl);
    }
    errorEl.textContent = message;
  };

  const clearFieldError = (field) => {
    if (!field) return;
    field.classList.remove("input-error");
    const errorEl = field.parentElement?.querySelector(".error-text");
    if (errorEl) {
      errorEl.remove();
    }
  };

  callbackForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const phoneField = document.getElementById("phone");
    const emailField = document.getElementById("email");
    const phoneValue = phoneField?.value?.trim() || "";
    const emailValue = emailField?.value?.trim() || "";
    const phoneValid = /^[0-9]{10,15}$/.test(phoneValue);
    const emailValid =
      emailValue === "" || /^[A-Za-z0-9._%+-]+@gmail\.com$/.test(emailValue);

    if (!phoneValid) {
      showFieldError(phoneField, "Please enter digits only (10-15 numbers).");
      return;
    }

    if (!emailValid) {
      showFieldError(emailField, "Please enter a valid @gmail.com email.");
      return;
    }

    clearFieldError(phoneField);
    clearFieldError(emailField);

    const payload = {
      full_name: document.getElementById("fullName")?.value?.trim() || "",
      phone: phoneValue,
      email: emailValue,
      preferred_course: document.getElementById("course")?.value || "",
      message: document.getElementById("message")?.value?.trim() || "",
      source_page: "contact",
    };

    try {
      const response = await fetch("http://localhost:5000/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      alert("Thanks! We will call you back shortly.");
      callbackForm.reset();
    } catch (error) {
      alert("Sorry, something went wrong. Please try again.");
    }
  });
}

const quickForm = document.getElementById("quickForm");
if (quickForm) {
  const showQuickError = (field, message) => {
    if (!field) return;
    field.classList.add("input-error");
    let errorEl = field.parentElement?.querySelector(".error-text");
    if (!errorEl) {
      errorEl = document.createElement("div");
      errorEl.className = "error-text";
      field.parentElement?.appendChild(errorEl);
    }
    errorEl.textContent = message;
  };

  const clearQuickError = (field) => {
    if (!field) return;
    field.classList.remove("input-error");
    const errorEl = field.parentElement?.querySelector(".error-text");
    if (errorEl) {
      errorEl.remove();
    }
  };

  quickForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nameField = document.getElementById("quickName");
    const phoneField = document.getElementById("quickPhone");
    const courseField = document.getElementById("quickCourse");

    const nameValue = nameField?.value?.trim() || "";
    const phoneValue = phoneField?.value?.trim() || "";
    const courseValue = courseField?.value || "";

    const phoneValid = /^[0-9]{10,15}$/.test(phoneValue);
    const courseValid = courseValue && courseValue !== "Choose Course";

    if (!nameValue) {
      showQuickError(nameField, "Please enter your full name.");
      return;
    }

    if (!phoneValid) {
      showQuickError(phoneField, "Please enter digits only (10-15 numbers).");
      return;
    }

    if (!courseValid) {
      showQuickError(courseField, "Please select a course.");
      return;
    }

    clearQuickError(nameField);
    clearQuickError(phoneField);
    clearQuickError(courseField);

    const payload = {
      full_name: nameValue,
      phone: phoneValue,
      email: "",
      preferred_course: courseValue,
      message: "Quick application",
      source_page: "home",
    };

    try {
      const response = await fetch("http://localhost:5000/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      alert("Thanks! We will contact you shortly.");
      quickForm.reset();
    } catch (error) {
      alert("Sorry, something went wrong. Please try again.");
    }
  });
}

const adminTableBody = document.getElementById("adminTableBody");
const adminSearch = document.getElementById("adminSearch");
const refreshAdmin = document.getElementById("refreshAdmin");
const logoutAdmin = document.getElementById("logoutAdmin");
let adminData = [];
const adminKey = localStorage.getItem("admin_key");

const renderAdminRows = (rows) => {
  if (!adminTableBody) return;
  adminTableBody.innerHTML = rows
    .map((row) => {
      const statusValue = row.status || "new";
      return `
        <tr>
          <td>${row.inquiry_id}</td>
          <td>${row.full_name || ""}</td>
          <td>${row.phone || ""}</td>
          <td>${row.email || ""}</td>
          <td>${row.preferred_course || ""}</td>
          <td>${row.source_page || ""}</td>
          <td>
            <span class="status-pill status-${statusValue.replace(/\s+/g, "-")}">${statusValue}</span>
          </td>
          <td>
            <select data-id="${row.inquiry_id}" data-status="${statusValue}" class="status-select">
              <option value="new">new</option>
              <option value="in-review">in-review</option>
              <option value="called">called</option>
              <option value="converted">converted</option>
              <option value="closed">closed</option>
            </select>
          </td>
          <td>
            ${
              statusValue === "closed"
                ? `<button class="btn btn-sm btn-outline delete-inquiry" data-id="${row.inquiry_id}">Delete</button>`
                : `<span class="muted">Mark closed to delete</span>`
            }
          </td>
        </tr>
      `;
    })
    .join("");

  adminTableBody.querySelectorAll(".status-select").forEach((select) => {
    const currentStatus = select.getAttribute("data-status");
    if (currentStatus) {
      select.value = currentStatus;
    }
    select.addEventListener("change", async (event) => {
      const id = event.target.getAttribute("data-id");
      const status = event.target.value;
      try {
        const response = await fetch(
          `http://localhost:5000/api/inquiries/${id}/status`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              "x-admin-key": adminKey || "",
            },
            body: JSON.stringify({ status }),
          }
        );

        if (!response.ok) {
          throw new Error("Update failed");
        }

        adminData = adminData.map((row) =>
          row.inquiry_id === Number(id) ? { ...row, status } : row
        );
        renderAdminRows(applyAdminFilter(adminSearch?.value || ""));
      } catch (error) {
        alert("Failed to update status.");
      }
    });
  });

  adminTableBody.querySelectorAll(".delete-inquiry").forEach((btn) => {
    btn.addEventListener("click", async (event) => {
      const id = event.target.getAttribute("data-id");
      if (!id) return;
      const confirmDelete = confirm("Delete this inquiry permanently?");
      if (!confirmDelete) return;

      try {
        const response = await fetch(
          `http://localhost:5000/api/inquiries/${id}`,
          {
            method: "DELETE",
            headers: { "x-admin-key": adminKey || "" },
          }
        );
        if (!response.ok) {
          throw new Error("Delete failed");
        }
        adminData = adminData.filter(
          (row) => row.inquiry_id !== Number(id)
        );
        renderAdminRows(applyAdminFilter(adminSearch?.value || ""));
      } catch (error) {
        alert("Failed to delete inquiry.");
      }
    });
  });
};

const applyAdminFilter = (query) => {
  const q = query.toLowerCase().trim();
  if (!q) return adminData;
  return adminData.filter((row) => {
    return (
      (row.full_name || "").toLowerCase().includes(q) ||
      (row.email || "").toLowerCase().includes(q) ||
      (row.phone || "").toLowerCase().includes(q)
    );
  });
};

const loadAdminData = async () => {
  if (!adminTableBody) return;
  try {
    const response = await fetch("http://localhost:5000/api/inquiries", {
      headers: { "x-admin-key": adminKey || "" },
    });
    if (!response.ok) {
      throw new Error("Failed to load");
    }
    adminData = await response.json();
    renderAdminRows(adminData);
  } catch (error) {
    adminTableBody.innerHTML =
      "<tr><td colspan=\"8\">Unable to load inquiries.</td></tr>";
  }
};

if (adminTableBody) {
  if (!adminKey) {
    window.location.href = "admin-login.html";
  }
  loadAdminData();
  refreshAdmin?.addEventListener("click", loadAdminData);
  adminSearch?.addEventListener("input", (event) => {
    renderAdminRows(applyAdminFilter(event.target.value));
  });
  logoutAdmin?.addEventListener("click", () => {
    localStorage.removeItem("admin_key");
    window.location.href = "admin-login.html";
  });
}

const adminLoginForm = document.getElementById("adminLoginForm");
if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.getElementById("adminKeyInput");
    const key = input?.value?.trim();
    if (!key) {
      alert("Please enter the admin key.");
      return;
    }
    localStorage.setItem("admin_key", key);
    window.location.href = "admin.html";
  });
}

const createInfoPopup = () => {
  if (document.getElementById("infoPopup")) {
    return;
  }

  const wrapper = document.createElement("div");
  wrapper.id = "infoPopup";
  wrapper.className = "popup-overlay";
  wrapper.innerHTML = `
    <div class="popup-card" role="dialog" aria-modal="true" aria-labelledby="popupTitle">
      <button class="popup-close" type="button" aria-label="Close">×</button>
      <h3 id="popupTitle">Get More Admission Info</h3>
      <p class="muted">Fill this quick form and our counselor will connect with you.</p>
      <form class="popup-form" id="popupForm">
        <input type="text" placeholder="Full Name" />
        <input
          type="tel"
          placeholder="Phone"
          pattern="^[0-9]{10,15}$"
          title="Please enter digits only (10-15 numbers)."
          required
        />
        <input
          type="email"
          placeholder="Email"
          pattern="^[A-Za-z0-9._%+-]+@gmail\\.com$"
          title="Please enter a valid @gmail.com email"
          required
        />
        <select>
          <option value="">Interested Course</option>
          <option>MBA</option>
          <option>B.Tech</option>
          <option>BBA</option>
          <option>BCA</option>
          <option>Other</option>
        </select>
        <button type="submit" class="btn btn-primary">Request Info</button>
      </form>
    </div>
  `;

  document.body.appendChild(wrapper);

  const closePopup = () => {
    wrapper.classList.remove("show");
  };

  wrapper.addEventListener("click", (event) => {
    if (event.target === wrapper) {
      closePopup();
    }
  });

  wrapper.querySelector(".popup-close")?.addEventListener("click", closePopup);

  const popupForm = wrapper.querySelector("#popupForm");
  if (popupForm) {
    const showPopupError = (field, message) => {
      if (!field) return;
      field.classList.add("input-error");
      let errorEl = field.parentElement?.querySelector(".error-text");
      if (!errorEl) {
        errorEl = document.createElement("div");
        errorEl.className = "error-text";
        field.parentElement?.appendChild(errorEl);
      }
      errorEl.textContent = message;
    };

    const clearPopupError = (field) => {
      if (!field) return;
      field.classList.remove("input-error");
      const errorEl = field.parentElement?.querySelector(".error-text");
      if (errorEl) {
        errorEl.remove();
      }
    };

    popupForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const inputs = popupForm.querySelectorAll("input, select");
      const phoneField = inputs[1];
      const emailField = inputs[2];
      const phoneValue = phoneField?.value?.trim() || "";
      const emailValue = emailField?.value?.trim() || "";
      const phoneValid = /^[0-9]{10,15}$/.test(phoneValue);
      const emailValid = /^[A-Za-z0-9._%+-]+@gmail\\.com$/.test(emailValue);

      if (!phoneValid) {
        showPopupError(phoneField, "Please enter digits only (10-15 numbers).");
        return;
      }

      if (!emailValid) {
        showPopupError(emailField, "Please enter a valid @gmail.com email.");
        return;
      }

      clearPopupError(phoneField);
      clearPopupError(emailField);

      const payload = {
        full_name: inputs[0]?.value?.trim() || "",
        phone: phoneValue,
        email: emailValue,
        preferred_course: inputs[3]?.value || "",
        message: "Popup request",
        source_page: "popup",
      };

      try {
        const response = await fetch("http://localhost:5000/api/inquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        alert("Thanks! We will contact you shortly.");
        popupForm.reset();
        closePopup();
      } catch (error) {
        alert("Sorry, something went wrong. Please try again.");
      }
    });
  }
};

const showInfoPopup = () => {
  const popup = document.getElementById("infoPopup");
  if (popup) {
    popup.classList.add("show");
  }
};

const startPopupTimer = () => {
  createInfoPopup();
  setTimeout(showInfoPopup, 30 * 1000);
  setInterval(showInfoPopup, 2 * 60 * 1000);
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startPopupTimer);
} else {
  startPopupTimer();
}
