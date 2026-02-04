const express = require("express");
const router = express.Router();
const department = require("../business/department");

router.get("/", (req, res) => {
    const result = department.get(req.query.company, req.query.dept_id);
    if (!result) {
        return res.json({ error: `Could not find department with dept_id ${req.query.dept_id}` });
    }
    res.json(result);
});

router.post("/", (req, res) => {
    const result = department.insert(req.body.company, req.body.dept_name, req.body.dept_no, req.body.location);
    if (!result || result.error) {
        return res.json({ error: result ? result.error : "Department insertion failed." });
    }
    return res.json({ success: result });
});


router.put("/", (req, res) => {
    const result = department.update(req.body.company, req.body.dept_id, req.body.dept_name, req.body.dept_no, req.body.location);
    if (!result) {
        return res.json({ error: `Could not update department with dept_id ${req.body.dept_id}` });
    }
    res.json({ success: result });
});

router.delete("/", (req, res) => {
    const result = department.delete(req.query.company, req.query.dept_id);
    if (result === 0) {
        return res.json({ error: `Could not delete department with dept_id ${req.query.dept_id}` });
    }
    res.json({ success: `Department ${req.query.dept_id} from ${req.query.company} deleted.` });
});

module.exports = router;
