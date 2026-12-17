# Appointment Booking System - User Guide

## 🏥 Overview

The new appointment booking system provides a guided, step-by-step experience for patients to schedule consultations at Renatus Cancer Centre.

## 🎯 Access the Booking System

**URL**: http://localhost:5173/book-appointment

## 📝 Booking Process

### Step 1: Choose Department
**What you see:**
- 7 department cards with medical icons
- Each card shows the department name and description
- Selected department is highlighted with teal border

**Available Departments:**
1. **Medical Oncology** - Cancer treatment, chemotherapy, immunotherapy
2. **Breast Cancer Care** - Comprehensive breast cancer treatment
3. **Breast Surgery** - Surgical oncology for breast conditions
4. **Cancer Prevention** - Screening and early detection
5. **Nutrition** - Clinical nutrition support
6. **Mental Health** - Psycho-oncology counseling
7. **Physiotherapy** - Rehabilitation and recovery

**Action:** Click on a department card to select it, then click "Continue to Doctor Selection"

---

### Step 2: Choose Doctor
**What you see:**
- Doctor cards with photos and credentials
- Each card shows:
  - Doctor's photo
  - Full name
  - Specialization badge
  - Qualifications (up to 2 displayed)
  - Experience label
- Selected doctor is highlighted with teal border and checkmark

**Features:**
- Only doctors available for the selected department are shown
- If no specific doctors are available, you can proceed with "Any Available Specialist"
- Each doctor card can be clicked to view more details

**Action:** Click on a doctor card to select them, then click "Continue to Date Selection"

---

### Step 3: Select Appointment Date
**What you see:**
- Interactive calendar with current month
- Navigation arrows for previous/next month
- Color-coded days:
  - **Teal fill** - Selected date
  - **Teal ring** - Today
  - **White/clickable** - Available dates
  - **Strikethrough** - Unavailable dates
  - **Grayed out** - Past dates

**How the calendar works:**
- Only dates when the doctor is available are clickable
- Past dates are automatically disabled
- Doctor's working days determine availability
- Leave days are marked as unavailable

**Calendar Legend:**
- Selected - Your chosen date
- Today - Current date
- Available - Dates you can book
- Unavailable - Doctor not available

**Action:** Click on an available date, then click "Continue to Time Selection"

---

### Step 4: Select Time Slot
**What you see:**
- Time slots organized by period:
  - **Morning** (Before 12:00 PM)
  - **Afternoon** (12:00 PM – 5:00 PM)
  - **Evening** (After 5:00 PM)
- Each period shows the number of available slots
- Loading indicator while fetching slots

**Features:**
- Slots are generated based on doctor's schedule
- Break times are automatically excluded
- For today's appointments, past slots are hidden
- 30-minute buffer added for same-day bookings

**Slot Status:**
- **White with border** - Available slot
- **Teal with white text** - Selected slot
- **Hidden** - Booked or past slots

**Action:** Click on a time slot, then click "Continue to Your Details"

---

### Step 5: Your Details
**What you see:**
- Comprehensive patient information form with the following fields:

**Required Fields (marked with *):**
- **Full Name** - Your complete name
- **Mobile Number** - 10-digit Indian mobile number (starting with 6, 7, 8, or 9)
- **Email Address** - Valid email for appointment confirmation
- **Appointment Type** - Choose from:
  - Initial Consultation
  - Follow-up
  - Second Opinion
  - Screening
- **Consultation Type** - Choose from:
  - In-Person
  - Video Consultation
- **Reason for Consultation** - Minimum 5 characters describing your symptoms or needs
- **Privacy Consent** - Must agree to be contacted

**Optional Fields:**
- **Age** - Your age (0-120)
- **Gender** - Male, Female, Other, or Prefer not to say
- **Additional Notes** - Any extra information you'd like to share

**Validation:**
- Real-time validation as you type
- Error messages appear below each field
- Red borders indicate invalid fields
- Form won't submit until all required fields are valid

**Action:** Fill all required fields with valid information, then click "Review Appointment"

---

### Step 6: Review Your Appointment
**What you see:**
- Complete summary of your booking in organized sections:

**1. Department & Doctor**
- Selected department
- Chosen doctor's name
- Edit button to go back to Step 1

**2. Date & Time**
- Selected appointment date (formatted as "Monday, January 15, 2024")
- Chosen time slot (e.g., "10:30 AM")
- Edit button to go back to Step 3

**3. Your Details**
- Patient name
- Mobile number
- Email address
- Age (if provided)
- Gender (if provided)
- Edit button to go back to Step 5

**4. Consultation Details**
- Appointment type
- Consultation type
- Reason for consultation
- Additional notes (if provided)
- Edit button to go back to Step 5

**Important Notice:**
A blue information box reminds you that the appointment requires confirmation from the reception desk.

**Action:** Review all details carefully. Use Edit buttons if you need to change anything. When ready, click "Submit Appointment Request"

---

### Success Confirmation
**What you see:**
- Green checkmark icon
- "Appointment Request Submitted" heading
- Confirmation message
- Appointment summary card with key details
- Action buttons:
  - **Call Reception** - Direct phone call to 9403319191
  - **Return to Home** - Navigate back to homepage

**What happens next:**
1. Reception team receives your request
2. They will call you to confirm the exact time slot
3. Confirmation is based on doctor's real-time availability

**Reference Note:**
In production, you'll receive a unique booking reference ID. Currently showing "FRONTEND-PREVIEW" for development.

---

## 🎨 Design Features

### Progress Tracking
- 6-step progress bar at the top
- Current step highlighted in teal
- Completed steps show checkmarks
- Click on completed steps to go back
- Mobile: Shows "Step X of 6" with current step name

### Navigation
- **Back Button** - Returns to previous step (preserves your data)
- **Continue Button** - Moves to next step (validates current step)
- **Edit Buttons** - Quick access to specific steps from review

### Responsive Design
- **Mobile (320px - 767px)**:
  - Single column layout
  - Full-width cards
  - Stacked time slots (2 columns)
  - Compact calendar
  - Touch-optimized
  
- **Tablet (768px - 1023px)**:
  - Two-column department grid
  - Two-column doctor grid
  - Three-column time slots
  - Comfortable spacing
  
- **Desktop (1024px+)**:
  - Three-column department grid
  - Three-column doctor grid
  - Four-column time slots
  - Sidebar with contact information

### Sidebar Information
**Visible on tablet and desktop:**
- **Direct Reception Desk** - Phone, email, and address
- **What to Bring** - List of documents to prepare
- **Need Help?** - Quick access to call reception

---

## 🔐 Privacy & Security

### Data Handling
- No personal information stored in browser
- Form data only kept during booking session
- Cleared after successful submission
- No sensitive data in URL

### Consent
- Explicit consent required before submission
- Clear explanation of how data will be used
- Reminder about confirmation requirement

---

## ⚠️ Important Notes

### Time Slot Availability
- Slots shown are based on doctor's schedule
- Final availability confirmed by reception
- Slots may be booked by another patient simultaneously
- Reception will offer alternatives if your chosen slot is unavailable

### Not for Emergencies
- This system is for planned consultations only
- For emergencies, call 108/112 immediately
- For urgent coordination, call reception: 9403319191

### Confirmation Required
- Online booking is NOT instant confirmation
- Reception desk must verify and confirm
- You will receive a call on your mobile number
- Do not consider appointment confirmed until reception calls

---

## 💡 Tips for Best Experience

### 1. Prepare Before You Start
- Have your previous medical reports ready
- Know your symptoms or consultation reason
- Keep your calendar handy
- Have your mobile phone accessible

### 2. Choose Flexible Options
- Select multiple possible dates if available
- Consider morning vs. afternoon preference
- Be open to alternative time slots

### 3. Provide Complete Information
- Use accurate contact details
- Describe symptoms clearly
- Mention any urgent concerns
- Add relevant medical history in notes

### 4. Mobile Phone Access
- Ensure phone is on and charged
- Reception will call to confirm
- Save Renatus number: 9403319191
- Check for missed calls

---

## 🆘 Troubleshooting

### "No available time slots for this date"
**Reason:** Doctor not available or all slots booked
**Solution:** 
- Select a different date
- Call reception for manual booking: 9403319191

### "Please select a department first"
**Reason:** Trying to access doctor step without selecting department
**Solution:** Click "Back" and select a department

### Form validation errors
**Common issues:**
- Mobile number must be 10 digits starting with 6-9
- Email must be valid format (name@domain.com)
- Symptoms must be at least 5 characters
- All required fields must be filled

### Calendar not showing dates
**Reason:** Doctor schedule not configured or no working days
**Solution:** Contact reception for manual booking

---

## 📞 Contact Support

**For any booking difficulties:**
- **Phone**: 9403319191
- **Email**: reception@renatuscentre.com
- **Address**: Mitra Mandal Chowk, Saras Baug Road, Pune 411009

**Reception Hours:**
- Monday to Saturday: 9:00 AM - 6:00 PM
- Sunday: Closed (Emergency calls accepted)

---

## ✅ Quick Checklist

Before submitting your appointment:
- [ ] Correct department selected
- [ ] Preferred doctor chosen
- [ ] Suitable date picked
- [ ] Convenient time slot selected
- [ ] All contact details accurate
- [ ] Symptoms clearly described
- [ ] Privacy consent given
- [ ] Ready to receive confirmation call

**After submission:**
- [ ] Keep phone accessible
- [ ] Watch for reception's call
- [ ] Prepare documents mentioned in sidebar
- [ ] Note down any questions for doctor
- [ ] Plan travel to hospital

---

**Remember**: This booking system makes requesting appointments easier, but reception confirmation is still required. They ensure the best possible scheduling based on real-time doctor availability and patient needs.
