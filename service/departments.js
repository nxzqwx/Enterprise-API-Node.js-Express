/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */


const express = require("express");
const router = express.Router();
const department = require("../business/department");

// GET all departments
router.get("/", (req, res) => {
    res.json(department.getAll(req.query.company));
});

module.exports = router;
