#include <iostream>
#include <vector>
#include <string>
#include <fstream>
#include <algorithm>

using namespace std;

// 1. هيكل بيانات الطالب (Student Struct)
struct Student {
    string id;
    string name;
    string faculty;
    int xp;
    int monthlyXp;
    bool hasVipPass;
    vector<string> completedMissions;
    vector<string> scannedStations;
    vector<string> earnedBadges;
};

// 2. هيكل بيانات محطات الكنز (QR Station Struct)
struct QRStation {
    string code;
    string title;
    string question;
    string correctAnswer;
    int rewardXp;
};

// 3. هيكل بيانات الفرق (Team Struct)
struct Team {
    string teamName;
    vector<string> memberIds;
    int teamXp;
};

vector<Student> students;
vector<QRStation> stations;
vector<Team> teams;

// تحديد مستوى الطالب بناءً على النقاط
string getStudentLevel(int xp) {
    if (xp >= 4500) return "OUST Legend";
    if (xp >= 3000) return "Champion";
    if (xp >= 1800) return "Achiever";
    if (xp >= 800)  return "Explorer";
    return "Beginner";
}

// تحديث الشارات وبطاقة VIP تلقائياً
void updateBadgesAndVIP(Student &s) {
    if (s.xp >= 3000 && !s.hasVipPass) {
        s.hasVipPass = true;
        cout << ">>> [CONGRATS] VIP Event Pass Unlocked for " << s.name << "!\n";
    }

    auto addBadge = [&](string badgeName) {
        if (find(s.earnedBadges.begin(), s.earnedBadges.end(), badgeName) == s.earnedBadges.end()) {
            s.earnedBadges.push_back(badgeName);
            cout << ">>> [NEW BADGE] " << s.name << " earned: " << badgeName << "!\n";
        }
    };

    if (s.xp >= 500)  addBadge("Tech Explorer");
    if (s.xp >= 1500) addBadge("Team Player");
    if (s.xp >= 3000) addBadge("Event Champion");
    if (s.xp >= 4500) addBadge("OUST Legend Master");
}

int findStudentIndex(string id) {
    for (int i = 0; i < (int)students.size(); i++) {
        if (students[i].id == id) return i;
    }
    return -1;
}

// 1. تسجيل الحضور الرسمي بالـ QR ومنع التكرار
void verifyQRAttendance(string studentId, string eventCode, int eventXp) {
    int idx = findStudentIndex(studentId);
    if (idx == -1) {
        cout << "[ERROR] Student ID not found!\n";
        return;
    }

    Student &s = students[idx];
    string missionKey = "ATTEND_" + eventCode;

    if (find(s.completedMissions.begin(), s.completedMissions.end(), missionKey) != s.completedMissions.end()) {
        cout << "[SECURITY ALERT] Duplicate QR Attendance blocked for " << s.name << "!\n";
        return;
    }

    s.completedMissions.push_back(missionKey);
    s.xp += eventXp;
    s.monthlyXp += eventXp;

    cout << "[VERIFIED] Attendance confirmed for " << s.name << " (+" << eventXp << " XP)\n";
    updateBadgesAndVIP(s);
}

// 2. نظام البحث عن الكنز (Campus Treasure Hunt)
void playTreasureStation(string studentId, string stationCode, string userAnswer) {
    int idx = findStudentIndex(studentId);
    if (idx == -1) {
        cout << "[ERROR] Student not found!\n";
        return;
    }

    Student &s = students[idx];

    if (find(s.scannedStations.begin(), s.scannedStations.end(), stationCode) != s.scannedStations.end()) {
        cout << "[SECURITY ALERT] Station " << stationCode << " already claimed by " << s.name << "!\n";
        return;
    }

    for (auto &st : stations) {
        if (st.code == stationCode) {
            if (userAnswer == st.correctAnswer) {
                s.scannedStations.push_back(stationCode);
                s.xp += st.rewardXp;
                s.monthlyXp += st.rewardXp;
                cout << "[SUCCESS] Station '" << st.title << "' unlocked! +" << st.rewardXp << " XP\n";
                updateBadgesAndVIP(s);
            } else {
                cout << "[WRONG ANSWER] Try again at station " << st.title << "!\n";
            }
            return;
        }
    }
    cout << "[ERROR] Invalid Station QR Code!\n";
}

// 3. عرض ترتيب الطلاب (Leaderboard)
void showLeaderboard() {
    vector<Student> sorted = students;
    sort(sorted.begin(), sorted.end(), [](const Student &a, const Student &b) {
        return a.xp > b.xp;
    });

    cout << "\n================ OUST GAME ZONE LEADERBOARD ================\n";
    for (int i = 0; i < (int)sorted.size(); i++) {
        cout << "#" << (i + 1) << " | " << sorted[i].name
             << " (" << sorted[i].id << ")"
             << " | XP: " << sorted[i].xp
             << " | Level: " << getStudentLevel(sorted[i].xp)
             << (sorted[i].hasVipPass ? " [VIP PASS]" : "") << "\n";
    }
    cout << "===========================================================\n";
}

// 4. تصدير البيانات لملف JSON لربطه بموقع الويب
void exportToWebJSON() {
    ofstream file("oust_gamification_export.json");
    file << "{\n  \"students\": [\n";
    for (int i = 0; i < (int)students.size(); i++) {
        file << "    {\n";
        file << "      \"id\": \"" << students[i].id << "\",\n";
        file << "      \"name\": \"" << students[i].name << "\",\n";
        file << "      \"xp\": " << students[i].xp << ",\n";
        file << "      \"level\": \"" << getStudentLevel(students[i].xp) << "\",\n";
        file << "      \"vipPass\": " << (students[i].hasVipPass ? "true" : "false") << "\n";
        file << "    }" << (i + 1 < (int)students.size() ? "," : "") << "\n";
    }
    file << "  ]\n}\n";
    file.close();
    cout << "[EXPORTED] Data synced to 'oust_gamification_export.json' for Web Portal!\n";
}

void seedInitialData() {
    students.push_back({"226401", "Ahmed Saad", "Computers & Info", 3500, 3500, true, {"ATTEND_EV101"}, {}, {"Tech Explorer", "Event Champion"}});
    students.push_back({"226479", "Omar Ahmed", "Computers & Info", 2850, 2850, false, {}, {}, {"Tech Explorer"}});
    students.push_back({"226415", "Sara Mohamed", "Engineering", 3120, 3120, true, {"ATTEND_EV101"}, {}, {"Tech Explorer", "Event Champion"}});

    stations.push_back({"STN-AI1", "AI Lab Booth", "What does AI stand for?", "Artificial Intelligence", 200});
    stations.push_back({"STN-ROBO", "Robotics Arena", "Which board powers OUST robots?", "Arduino", 150});

    teams.push_back({"OUST Cyber Falcons", {"226479", "226401"}, 6350});
}

int main() {
    seedInitialData();
    int choice;

    while (true) {
        cout << "\n--- OUST GAME ZONE (C++ Core Verification Engine) ---\n";
        cout << "1. Verify Event QR Attendance (Admin)\n";
        cout << "2. Scan Campus Treasure Hunt Station (Student)\n";
        cout << "3. Show Live Student Leaderboard\n";
        cout << "4. Export Synced Data to Web Portal (JSON)\n";
        cout << "0. Exit\n";
        cout << "Select option: ";
        cin >> choice;

        if (choice == 0) break;

        if (choice == 1) {
            string id, ev;
            cout << "Enter Student ID (e.g. 226479): ";
            cin >> id;
            cout << "Enter Event Code (e.g. EV101): ";
            cin >> ev;
            verifyQRAttendance(id, ev, 200);
        }
        else if (choice == 2) {
            string id, code, ans;
            cout << "Enter Student ID (e.g. 226479): ";
            cin >> id;
            cout << "Enter Station QR Code (e.g. STN-AI1): ";
            cin >> code;
            cin.ignore();
            cout << "Enter Station Answer: ";
            getline(cin, ans);
            playTreasureStation(id, code, ans);
        }
        else if (choice == 3) {
            showLeaderboard();
        }
        else if (choice == 4) {
            exportToWebJSON();
        }
    }
    return 0;
}
