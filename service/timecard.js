/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

const express = require("express");
const router = express.Router();
const timecard = require("../business/timecard");

// GET single timecard
router.get("/", (req, res) => {
    const result = timecard.get(req.query.timecard_id);
    if (!result) {
        return res.json({ error: `Could not find timecard with timecard_id ${req.query.timecard_id}` });
    }
    res.json(result);
});

// POST - Create new timecard (Form Parameters)
router.post("/", (req, res) => {
    const result = timecard.insert(
        req.body.start_time,
        req.body.end_time,
        parseInt(req.body.emp_id)
    );
    
    if (result.error) {
        return res.json({ error: result.error });
    }
    
    if (!result || result.getId() <= 0) {
        return res.json({ error: "Timecard was not inserted." });
    }
    
    res.json({ success: result });
});

// PUT - Update timecard (JSON)
router.put("/", (req, res) => {
    const result = timecard.update(
        parseInt(req.body.timecard_id),
        req.body.start_time,
        req.body.end_time,
        parseInt(req.body.emp_id)
    );
    
    if (result.error) {
        return res.json({ error: result.error });
    }
    
    if (!result) {
        return res.json({ error: `Could not update timecard with timecard_id ${req.body.timecard_id}` });
    }
    
    res.json({ success: result });
});

// DELETE timecard
router.delete("/", (req, res) => {
    const result = timecard.delete(req.query.timecard_id);
    if (result === 0 || !result) {
        return res.json({ error: `Could not delete timecard with timecard_id ${req.query.timecard_id}` });
    }
    res.json({ success: `Timecard ${req.query.timecard_id} deleted.` });
});

module.exports = router;

