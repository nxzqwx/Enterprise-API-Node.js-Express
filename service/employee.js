/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

const express = require("express");
const router = express.Router();
const employee = require("../business/employee");

// GET single employee
router.get("/", (req, res) => {
    const result = employee.get(req.query.emp_id);
    if (!result) {
        return res.json({ error: `Could not find employee with emp_id ${req.query.emp_id}` });
    }
    res.json(result);
});

// POST - Create new employee (Form Parameters)
router.post("/", (req, res) => {
    const result = employee.insert(
        req.body.emp_name,
        req.body.emp_no,
        req.body.hire_date,
        req.body.job,
        parseFloat(req.body.salary),
        parseInt(req.body.dept_id),
        parseInt(req.body.mng_id),
        req.body.company  // Use the form parameter

    );
    
    if (result.error) {
        return res.json({ error: result.error });
    }
    
    if (!result || result.getId() <= 0) {
        return res.json({ error: "Employee was not inserted." });
    }
    
    res.json({ success: result });
});

// PUT - Update employee (JSON)
router.put("/", (req, res) => {
    const result = employee.update(
        parseInt(req.body.emp_id),
        req.body.emp_name,
        req.body.emp_no,
        req.body.hire_date,
        req.body.job,
        parseFloat(req.body.salary),
        parseInt(req.body.dept_id),
        parseInt(req.body.mng_id),
        req.body.company
    );
    
    if (result.error) {
        return res.json({ error: result.error });
    }
    
    if (!result) {
        return res.json({ error: `Could not update employee with emp_id ${req.body.emp_id}` });
    }
    
    res.json({ success: result });
});

// DELETE employee
router.delete("/", (req, res) => {
    const result = employee.delete(req.query.emp_id);
    if (result === 0 || !result) {
        return res.json({ error: `Could not delete employee with emp_id ${req.query.emp_id}` });
    }
    res.json({ success: `Employee ${req.query.emp_id} deleted.` });
});

module.exports = router;
