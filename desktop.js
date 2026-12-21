(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  function initializeDesktop() {
    if ($("desktopApp")) return;

    const studio = window.AEStudio;

    if (!studio) {
      console.error("Video engine not available");
      return;
    }

    const app = document.createElement("div");
    app.id = "desktopApp";

    app.innerHTML = `
      <header class="ds-top">

        <div class="ds-logo">
          <div class="ds-icon-logo">AE</div>
          <div>
            <div class="ds-brand">AE × KIT</div>
            <div class="ds-version">MOTION STUDIO PRO</div>
          </div>
        </div>

        <div class="ds-divider"></div>

        <button class="ds-btn" id="dNew">＋ New</button>
        <button class="ds-btn" id="dOpen">Open</button>
        <button class="ds-btn" id="dSave">Save</button>
        <button class="ds-btn" id="dJSON">Save JSON</button>

        <div class="ds-spacer"></div>

        <span class="ds-badge">DESKTOP V6.0</span>

        <button class="ds-btn" id="dSettings">⚙</button>

        <button class="ds-export" id="dExport">
          ↑ EXPORT VIDEO
        </button>
      </header>

      <div class="ds-workspace">

        <aside class="ds-tools">
          <button class="ds-tool active"
            data-panel="code" title="Video Code">⌘</button>

          <button class="ds-tool"
            data-panel="character" title="Character">♟</button>

          <button class="ds-tool"
            data-panel="audio" title="Audio">♫</button>

          <button class="ds-tool"
            data-panel="text" title="Text">T</button>

          <button class="ds-tool"
            data-panel="settings" title="Settings">⚙</button>
        </aside>

        <section class="ds-library">

          <div class="ds-panel-title">
            PROJECT LIBRARY
          </div>

          <div class="ds-library-content">
            <div class="ds-section-label">
              Templates
            </div>

            <button class="ds-template" id="dTrading">
              <div class="ds-template-art trading">
                ↗ TRADING
              </div>
              <div class="ds-template-caption">
                Market Analysis
                <small>Candlestick Animation</small>
              </div>
            </button>

            <button class="ds-template" id="dEducation">
              <div class="ds-template-art education">
                03
              </div>
              <div class="ds-template-caption">
                Education
                <small>Motion Graphics</small>
              </div>
            </button>

            <button class="ds-template" id="dBlank">
              <div class="ds-template-art blank">＋</div>
              <div class="ds-template-caption">
                Blank Project
                <small>Create a new video</small>
              </div>
            </button>

            <div class="ds-section-label">Language</div>

            <select id="dLanguage"
              style="width:100%;padding:9px;background:#222231;
              color:white;border:1px solid #404052;border-radius:6px">
              <option value="darija">Darija</option>
              <option value="arabic">Arabic</option>
              <option value="english">English</option>
            </select>

            <div class="ds-section-label">My Projects</div>

            <div id="savedProjects"></div>

            <div class="ds-section-label">Shortcuts</div>

            <div class="ds-library-note">
              Space — Play / Pause<br>
              Ctrl + Enter — Build<br>
              Ctrl + S — Save<br>
              Ctrl + O — Open<br>
              Ctrl + E — Export<br>
              F11 — Fullscreen
            </div>
          </div>
        </section>

        <section class="ds-composition">

          <div class="ds-composition-header">
            <span class="ds-composition-title">
              Composition
            </span>

            <span class="ds-badge">9:16</span>

            <div class="ds-spacer"></div>

            <span style="font-size:11px;color:#aaaabb">
              1080 × 1920
            </span>
          </div>

          <div class="ds-stage" id="stage"></div>

          <div class="ds-scrubber" id="seekBox"></div>

          <div class="ds-transport" id="transport">
            <button class="ds-btn" id="dStart">|◀</button>
            <button class="ds-btn" id="dPrev">◀</button>
            <button class="ds-btn" id="dNext">▶</button>
            <button class="ds-btn" id="dEnd">▶|</button>
          </div>

        </section>

        <aside class="ds-inspector">
          <div class="ds-panel-title">INSPECTOR</div>

          <div class="ds-tabs">
            <button class="ds-tab active"
              data-panel="code">Code</button>

            <button class="ds-tab"
              data-panel="character">Character</button>

            <button class="ds-tab"
              data-panel="audio">Voice</button>

            <button class="ds-tab"
              data-panel="text">Text</button>

            <button class="ds-tab"
              data-panel="settings">Settings</button>
          </div>

          <div class="ds-inspector-content"
            id="inspectorContent"></div>
        </aside>

      </div>

      <section class="ds-timeline">

        <div class="ds-timeline-head">

          <span class="ds-timeline-title">TIMELINE</span>

          <span class="ds-timecode" id="timelineTime">
            00:00:00
          </span>

          <div class="ds-spacer"></div>

          <div class="ds-zoom">
            −
            <input id="timelineZoom"
              type="range" min="100" max="800"
              value="100" step="25">
            ＋
          </div>

        </div>

        <div class="ds-timeline-body">

          <div class="ds-track-labels">
            <div class="ds-track-label ruler">TRACKS</div>

            <div class="ds-track-label">
              <span class="ds-track-code">V1</span> Video
            </div>

            <div class="ds-track-label">
              <span class="ds-track-code">V2</span> Character
            </div>

            <div class="ds-track-label">
              <span class="ds-track-code">T1</span> Subtitles
            </div>

            <div class="ds-track-label">
              <span class="ds-track-code">A1</span> Audio
            </div>

            <div class="ds-track-label">
              <span class="ds-track-code">M1</span> Scenes
            </div>
          </div>

          <div class="ds-track-scroll" id="trackScroll">

            <div class="ds-track-inner" id="trackInner">

              <div class="ds-ruler" id="ruler"></div>
              <div class="ds-track" id="videoTrack"></div>
              <div class="ds-track" id="characterTrack"></div>
              <div class="ds-track" id="subtitleTrack"></div>
              <div class="ds-track" id="audioTrack"></div>
              <div class="ds-track" id="markerTrack"></div>

              <div class="ds-playhead" id="playhead"></div>

            </div>
          </div>
        </div>
      </section>

      <footer class="ds-statusbar">
        <div class="ds-status-dot"></div>
        <div id="statusBox"></div>
        <div class="ds-spacer"></div>
        <span id="dDuration"></span>
        <span class="ds-status-brand">
          AE × KIT MOTION STUDIO PRO
        </span>
      </footer>
    `;

    document.body.appendChild(app);

    $("stage").appendChild($("videoCanvas"));
    $("seekBox").appendChild($("scrubber"));

    $("transport").insertBefore(
      $("play"),
      $("dNext")
    );

    $("transport").appendChild($("timeLabel"));

    $("statusBox").appendChild($("status"));

    document.querySelectorAll(".engine-panel")
      .forEach(panel => {
        $("inspectorContent").appendChild(panel);
      });

    $("sourceUI").hidden = true;

    function showPanel(name) {
      document.querySelectorAll(".engine-panel")
        .forEach(panel => {
          panel.hidden = panel.dataset.name !== name;
        });

      document.querySelectorAll("[data-panel]")
        .forEach(button => {
          button.classList.toggle(
            "active",
            button.dataset.panel === name
          );
        });
    }

    document.querySelectorAll("[data-panel]")
      .forEach(button => {
        button.onclick = () => {
          showPanel(button.dataset.panel);
        };
      });

    function action(id, callback) {
      $(id).addEventListener("click", callback);
    }

    action("dNew", () => studio.template("blank"));
    action("dBlank", () => studio.template("blank"));
    action("dTrading", () => studio.template("trading"));
    action("dEducation", () => studio.template("education"));

    action("dOpen", studio.open);
    action("dSave", studio.save);
    action("dJSON", 
