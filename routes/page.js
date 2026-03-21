const express = require("express");
const { isLoggedIn, isNotLoggedIn } = require("../middlewears");
const {
  renderProfile,
  renderJoin,
  renderMain,
  renderHashtag,
} = require("../controllers/page");

const router = express.Router();

// router.use로 라우터용 미들웨어를 만들어 템플릿 엔진에서 서용할 user, followingCount, followerCount, followingIdList 변수를 res.locals로 설정å
router.use((req, res, next) => {
  res.locals.user = req.user;
  res.locals.followerCount = req.user?.Follower?.length || 0;
  res.locals.followingCount = req.user?.Followings?.length || 0;
  res.locals.followingIdList = res.locals.followings?.map((f) => f.id) || [];
  next();
});

router.get("/profile", isLoggedIn, renderProfile);
router.get("/join", isNotLoggedIn, renderJoin);
router.get("/", renderMain);
router.get("/hashtag", renderHashtag);

module.exports = router;
