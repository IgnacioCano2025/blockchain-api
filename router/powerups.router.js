const router = require('express').Router();
const powerupsController = require('../controllers/powerups.controller.js');

router.post('/mintItem', powerupsController.mintItem);
router.post('/equipItem', powerupsController.equipItem);

router.get('/getItemReflex', powerupsController.getItemReflex);
router.get('/getItemShoot', powerupsController.getItemShoot);
router.get('/getItemPass', powerupsController.getItemPass);
router.get('/getItemDefense', powerupsController.getItemDefense);
router.get('/getItemAttack', powerupsController.getItemAttack);
router.get('/getItemStrength', powerupsController.getItemStrength);

module.exports = router;
