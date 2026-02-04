/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */


const express = require("express");
const router = express.Router();
const company = require("../business/company");

// DELETE all company data
router.delete("/", (req, res) => {
    const result = company.delete(req.query.company);
    res.json(result);
});

module.exports = router;
