const router = require('express').Router();
const playerController = require('../controllers/player.controller.js');

router.post('/mintPlayer', playerController.mintPlayer);
router.post('/setPlayerPosition', playerController.setPlayerPosition);
router.post('/setPlayerShoot', playerController.setPlayerShoot);
router.post('/setPlayerPass', playerController.setPlayerPass);
router.post('/setPlayerDefense', playerController.setPlayerDefense);
router.post('/setPlayerAttack', playerController.setPlayerAttack);
router.post('/setPlayerStrength', playerController.setPlayerStrength);
router.post('/setPlayerReflex', playerController.setPlayerReflex);

router.get('/getPlayerPosition', playerController.getPlayerPosition);
router.get('/getPlayerShoot', playerController.getPlayerShoot);
router.get('/getPlayerPass', playerController.getPlayerPass);
router.get('/getPlayerDefense', playerController.getPlayerDefense);
router.get('/getPlayerAttack', playerController.getPlayerAttack);
router.get('/getPlayerStrength', playerController.getPlayerStrength);
router.get('/getPlayerReflex', playerController.getPlayerReflex);
router.get('/getPlayerStats', playerController.getPlayerStats);

module.exports = router;
