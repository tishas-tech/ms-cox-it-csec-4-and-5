// Turns one game from games.js into H5P Interactive Video content (the format Lumi makes).
// Questions appear inside the video, which pauses until the question is answered.
(function (g) {
  const V = { IV: "H5P.InteractiveVideo 1.28", MC: "H5P.MultiChoice 1.16" };
  const e = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const uid = (n, k) => { const h = (n * 7919 + k * 104729).toString(16).padStart(8, "0").slice(-8); return `${h}-6c0f-4a${String(k).padStart(2, "0")}-9b1e-${String(n).padStart(4, "0")}c0ffee00`.slice(0, 36); };
  function mc(q, n, k) {
    return {
      library: V.MC, subContentId: uid(n, k), metadata: { contentType: "Multiple Choice", license: "U", title: `Checkpoint ${k + 1}` },
      params: {
        question: `<p>${e(q[0])}</p>`,
        answers: q[1].map((t, i) => ({ text: `<div>${e(t)}</div>`, correct: i === q[2], tipsAndFeedback: { tip: "", chosenFeedback: i === q[2] ? `<div>Right! ${e(q[3])}</div>` : `<div>Not this one. ${e(q[3])}</div>`, notChosenFeedback: "" } })),
        overallFeedback: [{ from: 0, to: 100 }],
        behaviour: { enableRetry: true, enableSolutionsButton: true, enableCheckButton: true, type: "single", singlePoint: false, randomAnswers: true, showSolutionsRequiresInput: true, confirmCheckDialog: false, confirmRetryDialog: false, autoCheck: true, passPercentage: 100, showScorePoints: true },
        media: { disableImageZooming: false },
        UI: { checkAnswerButton: "Check", submitAnswerButton: "Submit", showSolutionButton: "Show solution", tryAgainButton: "Retry", tipsLabel: "Show tip", scoreBarLabel: "You got :num out of :total points", tipAvailable: "Tip available", feedbackAvailable: "Feedback available", readFeedback: "Read feedback", wrongAnswer: "Wrong answer", correctAnswer: "Correct answer", shouldCheck: "Should have been checked", shouldNotCheck: "Should not have been checked", noInput: "Please answer before viewing the solution", a11yCheck: "Check the answers.", a11yShowSolution: "Show the solution.", a11yRetry: "Retry the task." },
        confirmCheck: { header: "Finish ?", body: "Are you sure you wish to finish ?", cancelLabel: "Cancel", confirmLabel: "Finish" },
        confirmRetry: { header: "Retry ?", body: "Are you sure you wish to retry ?", cancelLabel: "Cancel", confirmLabel: "Confirm" }
      }
    };
  }
  // dur: the video's length in seconds
  function build(G, n, dur) {
    const end = Math.max(1, Math.floor(dur) - 2), t = c => Math.min(end, Math.round(c.at > 1 ? c.at : c.at === 1 ? end : c.at * dur));
    const content = {
      interactiveVideo: {
        video: { startScreenOptions: { title: G.title, hideStartTitle: false }, textTracks: { videoTrack: [] }, files: [{ path: `https://www.youtube.com/watch?v=${G.yt}`, mime: "video/YouTube", copyright: { license: "U" } }] },
        assets: {
          interactions: G.cps.map((c, k) => ({
            x: 8, y: 6, width: 38, height: 26, duration: { from: t(c), to: t(c) + 1 }, pause: true, displayType: "poster", buttonOnMobile: false, label: "",
            libraryTitle: "Multiple Choice", action: mc(c.q, n, k),
            adaptivity: { correct: { allowOptOut: false, message: "" }, wrong: { allowOptOut: false, message: "" }, requireCompletion: true },
            visuals: { backgroundColor: "rgb(255,255,255)", boxShadow: true }, goto: { type: "", visualize: false, time: 0 }
          })),
          bookmarks: G.cps.map((c, k) => ({ time: Math.max(0, t(c) - 1), label: `Checkpoint ${k + 1}` })),
          endscreens: [{ time: end + 1, label: "Your score" }]
        },
        summary: { displayAt: 3, task: { library: "H5P.Summary 1.10", params: { intro: "Choose the correct statement.", summaries: [{}] }, subContentId: uid(n, 99), metadata: { contentType: "Summary", license: "U", title: "Summary" } } }
      },
      override: { autoplay: false, loop: false, showBookmarksmenuOnLoad: false, showRewind10: true, preventSkippingMode: "forward", deactivateSound: false },
      l10n: { interaction: "Interaction", play: "Play", pause: "Pause", mute: "Mute, currently unmuted", unmute: "Unmute, currently muted", quality: "Video quality", captions: "Captions", close: "Close", fullscreen: "Fullscreen", exitFullscreen: "Exit fullscreen", summary: "Open summary dialog", bookmarks: "Bookmarks", endscreen: "Submit screen", defaultAdaptivitySeekLabel: "Continue", continueWithVideo: "Continue with video", more: "More player options", playbackRate: "Playback rate", rewind10: "Rewind 10 seconds", navDisabled: "Navigation is disabled", navForwardDisabled: "Navigation forward is disabled", sndDisabled: "Sound is disabled", requiresCompletionWarning: "You need to answer all the questions correctly before continuing.", back: "Back", hours: "Hours", minutes: "Minutes", seconds: "Seconds", currentTime: "Current time:", totalTime: "Total time:", singleInteractionAnnouncement: "Interaction appeared:", multipleInteractionsAnnouncement: "Multiple interactions appeared:", videoPausedAnnouncement: "Video was paused", content: "Content", answered: "@answered answered", endcardTitle: "@answered Question(s) answered", endcardInformation: "You have answered @answered questions, click below to submit your answers.", endcardInformationOnSubmitButtonDisabled: "You have answered @answered questions.", endcardInformationNoAnswers: "You have not answered any questions.", endcardInformationMustHaveAnswer: "You have to answer at least one question before you can submit your answers.", endcardSubmitButton: "Submit Answers", endcardSubmitMessage: "Your answers have been submitted!", endcardTableRowAnswered: "Answered questions", endcardTableRowScore: "Score", endcardAnsweredScore: "answered", endCardTableRowSummaryWithScore: "You got @score out of @total points for the @question that appeared after @minutes minutes and @seconds seconds.", endCardTableRowSummaryWithoutScore: "You have answered the @question that appeared after @minutes minutes and @seconds seconds." }
    };
    delete content.interactiveVideo.summary;
    const h5p = { title: G.title, language: "en", mainLibrary: "H5P.InteractiveVideo", embedTypes: ["div"], license: "U", authors: [{ name: "Ms. Tisha Cox", role: "Author" }], defaultLanguage: "en", preloadedDependencies: [] };
    return { h5p, content };
  }
  g.IVBUILD = { build, V };
  if (typeof module !== "undefined") module.exports = g.IVBUILD;
})(typeof window !== "undefined" ? window : globalThis);
