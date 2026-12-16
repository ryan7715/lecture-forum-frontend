// 사용자 정보를 집어넣는 seed 프로그램

import { ADMIN_TOKEN, BASE_URL } from "./config.js";

const API_URL = BASE_URL + "/admin/user/create";

async function generateUsers(count) {
    // count로 들어온 횟수만큼
    for (let i = 0; i < count; i++) {
        try {
            const unique = Math.random().toString(36).slice(-5);

            const dummyData = {
                username: `user_${unique}`,
                password: `password${Math.random().toString().slice(-3)}`,
                nickname: `유저_${unique}`,
                email: `user_${unique}@test.com`,
                phoneNumber: `010-${Math.random().toString().slice(-4)}-${Math.random().toString().slice(-4)}`,
                gender: "MALE",
                role: "USER",
            };

            // 만들어진 dummyData를 백엔드에게 전달
            // fetch(주소, 옵션);
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${ADMIN_TOKEN}`,
                },
                body: JSON.stringify(dummyData),
            });
            console.log(`[${i + 1}/${count}] ${response.ok ? "성공" : "실패"} / ${unique}`);
        } catch (error) {
            console.log(error);
        }
    }
}

generateUsers(50).then(() => {});
