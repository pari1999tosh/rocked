const router = require('express').Router();

const rockedController = require("../controller/rockedController.js")

router.get("/video/:videoId", rockedController.videoDetailsHandler);
router.post("/submit/:videoId", rockedController.videoWatchedHandler);
router.get("/leaderboard", rockedController.leaderBoardHandler);


module.exports = router;