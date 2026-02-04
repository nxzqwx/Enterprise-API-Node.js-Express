/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

const express = require("express");
const router = express.Router();
const timecard = require("../business/timecard");

// GET all timecards for employee
router.get("/", (req, res) => {
    res.json(timecard.getAll(req.query.emp_id));
});

module.exports = router;

