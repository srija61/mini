# 🗳️ DECENTRALIZED VOTING SYSTEM - VOTER TEST CREDENTIALS

## System Overview
- **Frontend URL**: http://localhost:8080
- **API Server**: http://localhost:8000
- **Blockchain**: Ganache (Port 8545)
- **Database**: SQLite (voting.db)

---

## 👤 ADMIN ACCOUNT

| Field | Value |
|-------|-------|
| Voter ID | `admin` |
| Password | `admin123` |
| Role | Administrator |

### Admin Functions:
✓ Add candidates to the election
✓ Set voting start and end dates
✓ View real-time election results

---

## 👥 VOTER TEST ACCOUNTS (15 Users Available)

Use these credentials to test the voter voting page:

### Group 1 - Quick Test Voters
| Voter ID | Password | Notes |
|----------|----------|-------|
| `voter1` | `pass123` | First test voter |
| `voter2` | `pass123` | Second test voter |
| `voter3` | `password123` | Alternative password |

### Group 2 - Named Test Voters
| Voter ID | Password |
|----------|----------|
| `john_doe` | `john123` |
| `jane_smith` | `jane456` |
| `raj_kumar` | `raj789` |
| `priya_patel` | `priya2024` |
| `amit_singh` | `amit321` |
| `sarah_wilson` | `sarah654` |
| `david_brown` | `david987` |
| `emily_davis` | `emily2024` |
| `michael_johnson` | `michael123` |
| `sophia_garcia` | `sophia456` |

### Group 3 - Special Test Voters
| Voter ID | Password |
|----------|----------|
| `voter4` | `secure456` |
| `voter5` | `voter2024` |

---

## 🎯 Testing Workflow

### Step 1: Admin Setup
1. Go to http://localhost:8080
2. Login with admin credentials (admin / admin123)
3. Click "Add Candidates" tab
4. Add 3-5 candidates with their party names
5. Click "Set Voting Dates" tab
6. Set voting dates (start now, end 1 hour from now)
7. Click "View Results" tab to see the dashboard

### Step 2: Voter Voting
1. **Open new browser tab/window** (to maintain separate sessions)
2. Go to http://localhost:8080
3. Login with any voter credential from the list above
4. Example: `voter1` / `pass123`
5. Select a candidate from the table
6. Click "Cast Vote" button
7. See success message

### Step 3: Multiple Voters
1. Repeat Step 2 with different voter credentials
2. Each voter can vote **only once**
3. After voting, message shows "Thank you for voting"
4. Refresh admin results tab to see updated vote counts

### Step 4: Check Results
1. Return to admin tab
2. Click "View Results" tab
3. See real-time voting results with:
   - Ranking of candidates
   - Vote counts
   - Vote percentages
   - Leading candidate indicator
   - Click "Refresh Results" for live updates

---

## ⚠️ Important Notes

1. **One Vote Per Voter**: Each voter can only vote once. After voting, they cannot vote again.

2. **Voting Window**: Voting is only available during the set dates/times. Admin must set dates first.

3. **Blockchain**: All votes are stored on the Ethereum blockchain (Ganache) for immutability.

4. **Results**: Admin can see live results and they update in real-time.

5. **Browser Sessions**: Use different browser tabs/windows for admin and voter testing to test simultaneously.

---

## 🔍 Troubleshooting

### Login Failed
- Check that you're using the **exact** password from the table
- Ensure the voter ID matches exactly (case-sensitive)
- Verify the API server is running on port 8000

### Voting Page Won't Load
- Ensure admin has set voting dates first
- Check that current time is within the voting window
- Verify Ganache blockchain is running on port 8545

### Results Won't Refresh
- Click the "Refresh Results" button
- Ensure at least one vote has been cast
- Check blockchain connection (Ganache)

---

## 📊 Sample Test Scenario

**Setup Phase (Admin)**:
```
1. Login: admin / admin123
2. Add Candidates:
   - Ram Kumar (Party A)
   - Priya Singh (Party B)
   - Amit Patel (Party C)
3. Set Dates: Now to 1 hour later
```

**Voting Phase (Multiple Voters)**:
```
1. voter1/pass123 → Votes for Priya Singh
2. voter2/pass123 → Votes for Ram Kumar
3. john_doe/john123 → Votes for Amit Patel
4. jane_smith/jane456 → Votes for Priya Singh
5. raj_kumar/raj789 → Votes for Ram Kumar
```

**Results**:
```
Rank 1: Priya Singh - 2 votes (40%)
Rank 2: Ram Kumar - 2 votes (40%)
Rank 3: Amit Patel - 1 vote (20%)
Total Votes: 5
```

---

## ✅ All Systems Status

| Component | Status | Port |
|-----------|--------|------|
| Frontend Server | ✅ Running | 8080 |
| API Server | ✅ Running | 8000 |
| Ganache Blockchain | ✅ Running | 8545 |
| SQLite Database | ✅ Ready | - |
| Voting Contract | ✅ Deployed | - |

