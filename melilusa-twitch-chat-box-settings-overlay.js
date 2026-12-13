document.addEventListener("DOMContentLoaded", () => {
  try {
    const storageKey = "melilusaTwitchChatBoxSettings";
    const twitchChannel = "melilusa";
    const widgetUrl =
      "https://shimldergamer47.github.io/sdg47-melilusa-chat-box-widget.html/";
    const defaultDurationSec = 10;
    const unitSeconds = { Sekunden: 1, Minuten: 60, Stunden: 3600 };
    const unitSingular = {
      Sekunden: "Sekunde",
      Minuten: "Minute",
      Stunden: "Stunde",
    };
    const units = Object.keys(unitSeconds);
    const securityEvents = ["copy", "dragstart", "keydown", "select"];

    const get = (id) => document.getElementById(id);

    const robotoBold = getComputedStyle(document.documentElement)
      .getPropertyValue("--font-family-var")
      .trim();

    const twitchChatboxSettingsHOne = get("twitchChatboxSettingsHOneId");
    const twitchChatboxPreviewIframe = get("twitchChatboxPreviewIframeId");
    const twitchUserChatEmbed = get("twitchUserChatEmbedId");

    const twitchPreviewUrlCopyTextInput = get(
      "twitchPreviewUrlCopyTextInputId",
    );
    const twitchPreviewUrlCopyBtnInput = get("twitchPreviewUrlCopyBtnInputId");

    const twitchExludeUserTextHOne = get("twitchExludeUserTextHOneId");
    const twitchExludeUserTextInput = get("twitchExludeUserTextInputId");
    const twitchExludeUserPlaceholderLabel = get(
      "twitchExludeUserPlaceholderLabelId",
    );
    const twitchExludeUserInsertBtnInput = get(
      "twitchExludeUserInsertBtnInputId",
    );
    const twitchInsertListUl = get("twitchInsertListUlId");

    const twitchExludeBotUserTextHOne = get("twitchExludeBotUserTextHOneId");
    const twitchExludeTextInput = get("twitchExludeTextInputId");
    const twitchExludePlaceholderLabel = get("twitchExludePlaceholderLabelId");
    const twitchExludeBotUserInsertBtnInput = get(
      "twitchExludeBotUserInsertBtnInputId",
    );
    const twitchWindowExludeInsertListUl = get(
      "twitchWindowExludeInsertListUlId",
    );

    const twitchMsgOnDurationTextHOne = get("twitchMsgOnDurationTextHOneId");
    const twitchMsgDurationNumberInput = get("twitchMsgDurationNumberInputId");
    const twitchMsgDurationSelectionDiv = get(
      "twitchMsgDurationSelectionContainerId",
    );
    const twitchChatMsgDurationSelectionDiv = get(
      "twitchChatMsgDurationSelectionContainerId",
    );
    const chatMsgDurationTextSpan = get("chatMsgDurationTextSpanId");
    const selectionSymbolsSpan = get("selectionSymbolsSpanId");
    const twitchMsgDurationInsertBtnInput = get(
      "twitchMsgDurationInsertBtnInputId",
    );
    const twitchMsgDurationTextP = get("twitchMsgDurationTextPId");
    const twitchMsgDurationInsertResultTextSpan = get(
      "twitchMsgDurationInsertResultTextSpanId",
    );

    const sdg47HomepageHOne = get("sdg47HomepageHOneId");
    const sdg47TwitchChannelHOne = get("sdg47TwitchChannelHOneId");
    const homepageImg = get("homepageImgId");
    const twitchChannelImg = get("twitchChannelImgId");

    const mainTimeDateDiv = get("mainTimeDateContainerId");
    const timeTextDiv = get("timeTextContainerId");
    const timeTextSpan = get("timeTextSpanId");
    const dateTextDiv = get("dateTextContainerId");
    const dateTextSpan = get("dateTextSpanId");

    function headStyleToken() {
      let style = document.querySelector("style");
      if (!style) {
        style = document.createElement("style");
        document.head.appendChild(style);
      }

      style.innerHTML = `
        .underline-hover {
          position: relative;
        }

        .underline-hover::after {
          content: "";
          background-color: rgb(255, 255, 255);
          position: absolute;
          left: 0;
          bottom: 0;
          transform: scaleX(0);
          transform-origin: center;
          width: 100%;
          height: 2px;
          border-radius: 5px;
          transition: transform 300ms cubic-bezier(0.445, 0.05, 0.55, 0.95);
        }

        .homepage-link:hover .underline-hover::after,
        .twitch-channel-link:hover .underline-hover::after,
        .underline-hover:hover::after {
          transform: scaleX(1);
        }

        .twitch-msg-duration-selection-container {
          position: relative;
        }

        .twitch-chat-msg-duration-selection-container:focus-visible {
          outline: 2px solid rgb(0, 247, 255);
          outline-offset: 2px;
        }

        .selection-symbols-span {
          transition: transform 200ms cubic-bezier(0.445, 0.05, 0.55, 0.95);
        }

        .twitch-chat-msg-duration-selection-container.open .selection-symbols-span {
          transform: rotate(180deg);
        }

        .duration-dropdown {
          position: absolute;
          top: calc(50% + 19px);
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
          width: 200px;
          display: none;
          flex-direction: column;
          background: rgba(20, 10, 40, 0.9);
          -webkit-backdrop-filter: blur(10px);
          backdrop-filter: blur(10px);
          border: 2px solid rgb(255, 255, 255);
          border-radius: 5px;
          padding: 2.5px;
        }

        .duration-dropdown.open {
          display: flex;
        }

        .duration-dropdown-option {
          height: 30px;
          display: flex;
          align-items: center;
          padding: 0px 8px;
          border-radius: 3px;
          font-size: 16px;
          color: rgb(255, 255, 255);
          text-shadow: 1px 1px 1px rgb(0, 0, 0);
          -webkit-user-select: none;
          user-select: none;
          cursor: pointer;
          transition: background 150ms linear;
        }

        .duration-dropdown-option:hover,
        .duration-dropdown-option.selected {
          background: rgba(255, 255, 255, 0.2);
        }
      `;
    }
    headStyleToken();

    document.body.style.fontFamily = robotoBold;

    function securityToken(element) {
      if (!element) return;

      securityEvents.forEach((event) =>
        element.addEventListener(event, (e) => e.preventDefault()),
      );

      Object.assign(element.style, {
        webkitUserSelect: "none",
        userSelect: "none",
        cursor: "default",
      });
    }

    function setLines(element, lines) {
      element.textContent = "";
      lines.forEach((line, index) => {
        if (index > 0) element.appendChild(document.createElement("br"));
        element.appendChild(document.createTextNode(line));
      });
    }

    function flashError(element) {
      element.style.borderColor = "rgb(255, 80, 80)";
      setTimeout(() => (element.style.borderColor = ""), 800);
    }

    (function elSetTextToken() {
      twitchChatboxSettingsHOne.textContent =
        "Melilusa - Twitch Chat Box Einstellungen";

      setLines(twitchExludeUserTextHOne, [
        "Twitch Chat User",
        "ausschliesen im",
        "Chat Box Overlay",
      ]);
      twitchExludeUserPlaceholderLabel.textContent =
        "Twitch User Namen eingeben";

      setLines(twitchExludeBotUserTextHOne, [
        "Twitch Bot User",
        "ausschliesen im",
        "Chat Box Overlay",
      ]);
      twitchExludePlaceholderLabel.textContent =
        "Twitch User Bot Namen eingeben";

      setLines(twitchMsgOnDurationTextHOne, [
        "Twitch Chat Box",
        "Anzeige dauer",
      ]);
      selectionSymbolsSpan.textContent = "▼";

      sdg47HomepageHOne.textContent = "Shiml_der_Gamer47 Homepage";
      sdg47TwitchChannelHOne.textContent = "Twitch Channel";
    })();

    sdg47HomepageHOne.classList.add("underline-hover");
    sdg47TwitchChannelHOne.classList.add("underline-hover");

    const def = "default";
    const pointer = "pointer";

    [sdg47HomepageHOne, sdg47TwitchChannelHOne]
      .filter(Boolean)
      .forEach((element) => {
        if (!element) return;

        element.addEventListener("mouseover", (e) => {
          e.preventDefault();

          element.style.cursor = pointer;
        });

        element.addEventListener("mouseout", (e) => {
          e.preventDefault();

          element.style.cursor = def;
        });
      });

    const state = { users: [], bots: [], duration: 0, unit: "Minuten" };

    const isValidName = (name) => /^[a-z0-9_]{1,25}$/.test(name);

    function loadState() {
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        if (!saved) return;

        state.users = Array.isArray(saved.users)
          ? saved.users.filter(isValidName)
          : [];
        state.bots = Array.isArray(saved.bots)
          ? saved.bots.filter(isValidName)
          : [];
        state.duration =
          Number.isFinite(saved.duration) &&
          saved.duration >= 0 &&
          saved.duration <= 100
            ? saved.duration
            : 0;
        state.unit = units.includes(saved.unit) ? saved.unit : "Minuten";
      } catch {}
    }

    function saveState() {
      try {
        localStorage.setItem(storageKey, JSON.stringify(state));
      } catch {}
    }

    function settingsUrlToken() {
      const params = [];

      if (state.users.length) {
        params.push(`twitch_user_ausschließen=${state.users.join("+")}`);
      }
      if (state.bots.length) {
        params.push(`twitch_bot_user_ausschließen=${state.bots.join("+")}`);
      }
      if (state.duration > 0) {
        params.push(
          `twitch_chat_nachrichten_anzeige_dauer=${state.duration * unitSeconds[state.unit]}`,
        );
      }

      return widgetUrl + (params.length ? `?${params.join("&")}` : "");
    }

    twitchPreviewUrlCopyTextInput.readOnly = true;
    twitchPreviewUrlCopyTextInput.addEventListener("focus", () =>
      twitchPreviewUrlCopyTextInput.select(),
    );

    twitchPreviewUrlCopyBtnInput.addEventListener("click", async () => {
      const text = twitchPreviewUrlCopyTextInput.value;

      try {
        await navigator.clipboard.writeText(text);
      } catch {
        twitchPreviewUrlCopyTextInput.select();
        document.execCommand("copy");
      }

      twitchPreviewUrlCopyBtnInput.value = "Kopiert!";
      setTimeout(() => (twitchPreviewUrlCopyBtnInput.value = "Kopieren"), 1500);
    });

    const lists = [
      {
        key: "users",
        input: twitchExludeUserTextInput,
        btn: twitchExludeUserInsertBtnInput,
        ul: twitchInsertListUl,
        liClass: "twitch-window-insert-list",
        delClass: "twitch-exlude-user-delection-btn-input",
      },
      {
        key: "bots",
        input: twitchExludeTextInput,
        btn: twitchExludeBotUserInsertBtnInput,
        ul: twitchWindowExludeInsertListUl,
        liClass: "twitch-window-exlude-insert-list",
        delClass: "twitch-window-exlude-insert-delection-btn-input",
      },
    ];

    function renderList(list) {
      list.ul.textContent = "";

      state[list.key].forEach((name) => {
        const li = document.createElement("li");
        li.className = list.liClass;
        li.appendChild(document.createTextNode(name));

        const delBtn = document.createElement("input");
        delBtn.type = "button";
        delBtn.value = "Löschen";
        delBtn.title = "Löschen";
        delBtn.className = list.delClass;
        delBtn.addEventListener("click", () => {
          state[list.key] = state[list.key].filter((n) => n !== name);
          applyState();
        });

        li.appendChild(delBtn);
        list.ul.appendChild(li);
      });
    }

    lists.forEach((list) => {
      const addName = () => {
        const name = list.input.value.trim().toLowerCase().replace(/^@/, "");

        if (!isValidName(name) || state[list.key].includes(name)) {
          flashError(list.input);
          return;
        }

        state[list.key].push(name);
        list.input.value = "";
        applyState();
      };

      list.btn.addEventListener("click", addName);
      list.input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") addName();
      });
    });

    const dropdownEl = document.createElement("div");
    dropdownEl.className = "duration-dropdown";
    dropdownEl.setAttribute("role", "listbox");
    twitchMsgDurationSelectionDiv.appendChild(dropdownEl);

    twitchChatMsgDurationSelectionDiv.tabIndex = 0;
    twitchChatMsgDurationSelectionDiv.setAttribute("role", "button");
    twitchChatMsgDurationSelectionDiv.setAttribute("aria-haspopup", "listbox");

    function setDropdownOpen(open) {
      dropdownEl.classList.toggle("open", open);
      twitchChatMsgDurationSelectionDiv.classList.toggle("open", open);
      twitchChatMsgDurationSelectionDiv.setAttribute(
        "aria-expanded",
        String(open),
      );
    }

    units.forEach((unit) => {
      const option = document.createElement("div");
      option.className = "duration-dropdown-option";
      option.dataset.unit = unit;
      option.setAttribute("role", "option");
      option.textContent = unit;
      option.addEventListener("click", () => {
        state.unit = unit;
        setDropdownOpen(false);
        applyState();
      });
      dropdownEl.appendChild(option);
    });

    twitchChatMsgDurationSelectionDiv.addEventListener("click", () =>
      setDropdownOpen(!dropdownEl.classList.contains("open")),
    );

    twitchChatMsgDurationSelectionDiv.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setDropdownOpen(!dropdownEl.classList.contains("open"));
      } else if (e.key === "Escape") {
        setDropdownOpen(false);
      }
    });

    document.addEventListener("click", (e) => {
      if (!twitchMsgDurationSelectionDiv.contains(e.target))
        setDropdownOpen(false);
    });

    // Zahl, die gerade im Feld steht (0 = leer oder ungültig)
    function draftDuration() {
      const raw = twitchMsgDurationNumberInput.value.trim();
      const value = Math.floor(Number(raw));

      return raw !== "" &&
        !twitchMsgDurationNumberInput.validity.badInput &&
        Number.isFinite(value) &&
        value > 0 &&
        value <= 100
        ? value
        : 0;
    }

    function renderResult() {
      const shown = draftDuration();

      twitchMsgDurationInsertResultTextSpan.textContent = `${shown} ${shown === 1 ? unitSingular[state.unit] : state.unit}`;
      twitchMsgDurationInsertResultTextSpan.title = shown
        ? ""
        : `Ohne Angabe gilt der Standard: ${defaultDurationSec} Sekunden`;
    }

    function renderDuration() {
      chatMsgDurationTextSpan.textContent = state.unit;

      Array.from(dropdownEl.children).forEach((option) =>
        option.classList.toggle("selected", option.dataset.unit === state.unit),
      );

      // Satz: das Wort in der Mitte folgt der Auswahl
      setLines(twitchMsgDurationTextP, [
        `Die Angegebene Zeit ${state.unit} wird`,
        "die Dauer der Chat Nachrichten",
        "in der Twitch Chat box angezeigt!",
      ]);

      renderResult();
    }

    const insertDuration = () => {
      const raw = twitchMsgDurationNumberInput.value.trim();
      const value = raw === "" ? 0 : Math.floor(Number(raw));

      if (
        twitchMsgDurationNumberInput.validity.badInput ||
        !Number.isFinite(value) ||
        value < 0 ||
        value > 100
      ) {
        flashError(twitchMsgDurationNumberInput);
        return;
      }

      state.duration = value;
      twitchMsgDurationNumberInput.value = value > 0 ? value : "";
      applyState();
    };

    twitchMsgDurationInsertBtnInput.addEventListener("click", insertDuration);
    twitchMsgDurationNumberInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") insertDuration();
    });
    twitchMsgDurationNumberInput.addEventListener("input", renderResult);

    function applyState() {
      lists.forEach(renderList);
      renderDuration();

      const url = settingsUrlToken();
      twitchPreviewUrlCopyTextInput.value = url;

      if (twitchChatboxPreviewIframe.getAttribute("src") !== url) {
        twitchChatboxPreviewIframe.src = url;
      }

      saveState();
    }

    loadState();
    twitchMsgDurationNumberInput.value =
      state.duration > 0 ? state.duration : "";
    applyState();

    (function twitchChatEmbedToken() {
      const parentDomain = window.location.hostname;

      if (!parentDomain) {
        setLines(twitchUserChatEmbed, [
          "Twitch Chat braucht eine Domain.",
          "Öffne die Seite über https://",
          "oder http://localhost.",
        ]);
        Object.assign(twitchUserChatEmbed.style, {
          color: "rgb(255, 255, 255)",
          textAlign: "center",
          fontSize: "16px",
        });

        return;
      }

      const chatFrame = document.createElement("iframe");
      chatFrame.width = "100%";
      chatFrame.height = "100%";
      chatFrame.src = `https://www.twitch.tv/embed/${twitchChannel}/chat?parent=${encodeURIComponent(
        parentDomain,
      )}&darkpopout`;
      chatFrame.title = `Twitch Chat von ${twitchChannel}`;
      chatFrame.style.border = "none";
      chatFrame.style.borderRadius = "10px";
      chatFrame.loading = "lazy";
      twitchUserChatEmbed.appendChild(chatFrame);
    })();

    let timeHover = false;

    function timeDateToken() {
      const now = new Date();
      const pad = (n) => String(n).padStart(2, "0");

      const hours = pad(now.getHours());
      const minutes = pad(now.getMinutes());
      const seconds = pad(now.getSeconds());

      timeTextSpan.textContent = timeHover
        ? `${hours}:${minutes}:${seconds}`
        : `${hours}:${minutes}`;
      dateTextSpan.textContent = `${pad(now.getDate())}.${pad(now.getMonth() + 1)}.${now.getFullYear()}`;
    }

    mainTimeDateDiv.addEventListener("mouseenter", () => {
      timeHover = true;
      timeDateToken();
    });
    mainTimeDateDiv.addEventListener("mouseleave", () => {
      timeHover = false;
      timeDateToken();
    });

    timeDateToken();
    setInterval(timeDateToken, 1000);

    [
      twitchChatboxSettingsHOne,
      twitchExludeUserTextHOne,
      twitchExludeUserPlaceholderLabel,
      twitchExludeBotUserTextHOne,
      twitchExludePlaceholderLabel,
      twitchMsgOnDurationTextHOne,
      chatMsgDurationTextSpan,
      selectionSymbolsSpan,
      twitchMsgDurationTextP,
      twitchMsgDurationInsertResultTextSpan,
      sdg47HomepageHOne,
      sdg47TwitchChannelHOne,
      homepageImg,
      twitchChannelImg,
      mainTimeDateDiv,
      timeTextDiv,
      timeTextSpan,
      dateTextDiv,
      dateTextSpan,
    ].forEach(securityToken);
  } catch (error) {
    console.error("Haupt-Fehler:", error);
  }
});
