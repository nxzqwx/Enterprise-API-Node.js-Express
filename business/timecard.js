/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

const BusinessEntity = require("./businessentity");

class Timecard extends BusinessEntity {
    
    // GET single timecard
    get(timecard_id) {
        return this.dl.getTimecard(timecard_id);
    }
    
    // GET all timecards for employee
    getAll(emp_id) {
        return this.dl.getAllTimecard(emp_id);
    }
    
    // Helper: Check if date is Mon-Fri
    isWeekday(date) {
        const day = date.getDay();
        return day >= 1 && day <= 5; // 1=Monday, 5=Friday
    }
    
    // Helper: Check if time is between 06:00-18:00
    isValidTime(date) {
        const hours = date.getHours();
        return hours >= 6 && hours <= 18;
    }
    
    // Helper: Check if date is within last 7 days
    isWithinLastWeek(date) {
        const now = new Date();
        const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return date >= sevenDaysAgo && date <= now;
    }
    
    // POST - Insert new timecard with validations
    insert(start_time, end_time, emp_id) {
        // Validation 1: emp_id must exist
        const employee = this.dl.getEmployee(emp_id);
        if (!employee) {
            return { error: `Employee with emp_id ${emp_id} does not exist.` };
        }
        
        // Parse dates
        const startDate = new Date(start_time);
        const endDate = new Date(end_time);
        
        // Validation 2: start_time must be within last 7 days
        if (!this.isWithinLastWeek(startDate)) {
            return { error: `Start time ${start_time} must be within the last 7 days.` };
        }
        
        // Validation 3: start_time must be Monday-Friday
        if (!this.isWeekday(startDate)) {
            return { error: `Start time ${start_time} must be on a weekday (Monday-Friday).` };
        }
        
        // Validation 4: start_time must be between 06:00-18:00
        if (!this.isValidTime(startDate)) {
            return { error: `Start time ${start_time} must be between 06:00 and 18:00.` };
        }
        
        // Validation 5: end_time must be at least 1 hour after start_time
        const hoursDiff = (endDate - startDate) / (1000 * 60 * 60);
        if (hoursDiff < 1) {
            return { error: `End time must be at least 1 hour after start time.` };
        }
        
        // Validation 6: end_time must be same day as start_time
        if (startDate.toDateString() !== endDate.toDateString()) {
            return { error: `End time ${end_time} must be on the same day as start time.` };
        }
        
        // Validation 7: end_time must be between 06:00-18:00
        if (!this.isValidTime(endDate)) {
            return { error: `End time ${end_time} must be between 06:00 and 18:00.` };
        }
        
        // Validation 8: No duplicate start_time date for this employee
        const allTimecards = this.dl.getAllTimecard(emp_id);
        const startDateStr = startDate.toISOString().split('T')[0];
        for (let tc of allTimecards) {
            const existingStartDate = new Date(tc.getStartTime()).toISOString().split('T')[0];
            if (existingStartDate === startDateStr) {
                return { error: `A timecard already exists for employee ${emp_id} on ${startDateStr}.` };
            }
        }
        
        // Create and insert timecard
        const timecard = new this.dl.Timecard(start_time, end_time, emp_id);
        const result = this.dl.insertTimecard(timecard);
        
        if (!result || result.getId() <= 0) {
            return { error: `Timecard not inserted.` };
        }
        
        return result;
    }
    
    // PUT - Update timecard with same validations
    update(timecard_id, start_time, end_time, emp_id) {
        // Check if timecard exists
        const timecard = this.dl.getTimecard(timecard_id);
        if (!timecard) {
            return { error: `Timecard with timecard_id ${timecard_id} does not exist.` };
        }
        
        // Same validations as insert
        const employee = this.dl.getEmployee(emp_id);
        if (!employee) {
            return { error: `Employee with emp_id ${emp_id} does not exist.` };
        }
        
        const startDate = new Date(start_time);
        const endDate = new Date(end_time);
        
        if (!this.isWithinLastWeek(startDate)) {
            return { error: `Start time ${start_time} must be within the last 7 days.` };
        }
        
        if (!this.isWeekday(startDate)) {
            return { error: `Start time ${start_time} must be on a weekday (Monday-Friday).` };
        }
        
        if (!this.isValidTime(startDate)) {
            return { error: `Start time ${start_time} must be between 06:00 and 18:00.` };
        }
        
        const hoursDiff = (endDate - startDate) / (1000 * 60 * 60);
        if (hoursDiff < 1) {
            return { error: `End time must be at least 1 hour after start time.` };
        }
        
        if (startDate.toDateString() !== endDate.toDateString()) {
            return { error: `End time ${end_time} must be on the same day as start time.` };
        }
        
        if (!this.isValidTime(endDate)) {
            return { error: `End time ${end_time} must be between 06:00 and 18:00.` };
        }
        
        // Check for duplicate (excluding current timecard)
        const allTimecards = this.dl.getAllTimecard(emp_id);
        const startDateStr = startDate.toISOString().split('T')[0];
        for (let tc of allTimecards) {
            if (tc.getId() === timecard_id) continue; // Skip current timecard
            const existingStartDate = new Date(tc.getStartTime()).toISOString().split('T')[0];
            if (existingStartDate === startDateStr) {
                return { error: `A timecard already exists for employee ${emp_id} on ${startDateStr}.` };
            }
        }
        
        // Update timecard fields
        timecard.setStartTime(start_time);
        timecard.setEndTime(end_time);
        timecard.setEmpId(emp_id);
        
        const result = this.dl.updateTimecard(timecard);
        if (!result) {
            return { error: `Could not update timecard with timecard_id ${timecard_id}` };
        }
        
        return result;
    }
    
    // DELETE timecard
    delete(timecard_id) {
        return this.dl.deleteTimecard(timecard_id);
    }
}

module.exports = new Timecard();

