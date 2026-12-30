import { useEffect, useState } from "react";
import  { RoleType, type User } from "../../types/user.type.ts";
import type { Post } from "../../types/post.type.ts";
import type { Inquiry } from "../../types/inquiry.type.ts";
import { AdminContainer, AdminLoadingText, AdminPageHeader, AdminTable, AdminTd, AdminTh, AdminTitle } from "../../styles/AdminStyles.tsx";
import Card from "../../components/common/card/Card.tsx";
import Button from "../../components/common/button/Button.tsx";
import { Link } from "react-router";
import Badge from "../../components/common/badge/Badge.tsx";
import adminDashboardApi from "../../api/admin/adminDashboardApi.ts";

// const RECENT_SIZE = 5;

function AdminDashboard() {
    // 최근 가입 사용자 목록   => adminUserApi.getUserList(page, size)
    // 최근 통합 게시물 목록   => postApi.fetchPostList(categoryId, page, size)
    // 최근 1:1 문의 목록    => adminInquiryApi.getInquiryList(page, size)

    // 3개의 API를 통해 백엔드에게 요청을 보내서 각각 받아오고, 각각 state에 저장해서, 각각 화면에 출력해줘야 함
    // 3번의 요청, 3번의 응답

    // 백엔드 개발자에게 가서 "나 지금 대시보드 만드는데 이러이러이러한 값이 필요해 만들어줘"
    // /admin/dashboard

    const [recentUser, setRecentUser] = useState<User[]>([]);
    const [recentPost, setRecentPost] = useState<Post[]>([]);
    const [recentInquiry, setRecentInquiry] = useState<Inquiry[]>([]);

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadDashboardData = async () => {
            try {
                // Javascript는 태생적으로 자바스크립트 엔진에 일꾼(토큰)이 하나 뿐
                // 그래서 다른 언어(C++, Go, Java 등)처럼 완벽한 멀티태스킹 - 병렬처리 - 은 불가능함
                // 하지만 흉내는 내줄 수 있음 -> 기다리는 동안 다른 일을 처리하는 수준까지는
                // const [userResult, postResult, inquiryResult] = await Promise.allSettled([
                //     adminUserApi.fetchUserList(1, RECENT_SIZE),
                //     postApi.fetchPostList(1, RECENT_SIZE),
                //     inquiryApi.getInquiryList(1, RECENT_SIZE)
                // ]);
                //
                // if (userResult.status === "fulfilled") {
                //     setRecentUser(userResult.value.list);
                // } else {
                //     console.log("최근 가입 사용자 조회 실패:", userResult.reason);
                // }
                //
                // if (postResult.status === "fulfilled") {
                //     setRecentPost(postResult.value.list);
                // } else {
                //     console.log("최근 등록 게시글 조회 실패:", postResult.reason);
                // }
                //
                // if (inquiryResult.status === "fulfilled") {
                //     setRecentInquiry(inquiryResult.value.list);
                // } else {
                //     console.log("최근 1:1 문의 게시글 조회 실패:", inquiryResult.reason);
                // }
                const result = await adminDashboardApi.getDashboard();
                setRecentUser(result.userList);
                setRecentPost(result.postList);
                setRecentInquiry(result.inquiryList);
            } catch (error) {
                console.log(error);
                alert("최근 정보를 불러오는데 실패했습니다.");
            } finally {
                setIsLoading(false);
            }
        }

        loadDashboardData().then(() => {})
    }, []);

    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>관리자 대시보드</AdminTitle>
            </AdminPageHeader>

            {isLoading ? (
                <Card>
                    <AdminLoadingText>불러오는 중...</AdminLoadingText>
                </Card>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                    <Card>
                        <AdminPageHeader>
                            <h2 style={{ margin: 0, fontSize: "20px" }}>최근 가입 사용자</h2>
                            <Button color={"primary"} variant={"text"} as={Link} to={"/admin/user"}>
                                전체보기
                            </Button>
                        </AdminPageHeader>

                        <AdminTable>
                            <thead>
                            <AdminTh $width={"8%"}>ID</AdminTh>
                            <AdminTh $width={"18%"}>아이디</AdminTh>
                            <AdminTh $width={"20%"}>닉네임</AdminTh>
                            <AdminTh $width={"12%"}>권한</AdminTh>
                            <AdminTh $width={"12%"}>상태</AdminTh>
                            <AdminTh $width={"30%"}>가입일</AdminTh>
                            </thead>
                            <tbody>
                            {recentUser.length === 0 ? (
                                <tr>
                                    <AdminTd
                                        colSpan={6}
                                        style={{ textAlign: "center", padding: "40px" }}>
                                        최근 가입한 사용자가 없습니다.
                                    </AdminTd>
                                </tr>
                            ) : (
                                recentUser.map(user => (
                                    <tr key={user.id}>
                                        <AdminTd>{user.id}</AdminTd>
                                        <AdminTd>{user.username}</AdminTd>
                                        <AdminTd>{user.nickname}</AdminTd>
                                        <AdminTd>
                                            <Badge
                                                color={
                                                    user.role === RoleType.ADMIN
                                                        ? "error"
                                                        : "primary"
                                                }>
                                                {user.role === RoleType.ADMIN
                                                    ? "관리자"
                                                    : "일반"}
                                            </Badge>
                                        </AdminTd>
                                        <AdminTd>
                                            <Badge
                                                color={user.deletedAt ? "default" : "success"}>
                                                {user.deletedAt ? "탈퇴" : "정상"}
                                            </Badge>
                                        </AdminTd>
                                        <AdminTd>
                                            {new Date(user.createdAt).toLocaleString()}
                                        </AdminTd>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </AdminTable>
                    </Card>
                    <Card>
                        <AdminPageHeader>
                            <h2 style={{ margin: 0, fontSize: "1.125rem" }}>최근 게시글</h2>
                            <Button as={Link} to="/admin/post" variant="text" color="primary">
                                전체보기
                            </Button>
                        </AdminPageHeader>
                        <AdminTable>
                            <thead>
                            <AdminTh $width="8%">ID</AdminTh>
                            <AdminTh $width="44%">제목</AdminTh>
                            <AdminTh $width="18%">작성자</AdminTh>
                            <AdminTh $width="30%">작성일</AdminTh>
                            </thead>
                            <tbody>
                            {recentPost.length === 0 ? (
                                <tr>
                                    <AdminTd
                                        colSpan={4}
                                        style={{ textAlign: "center", padding: "40px" }}>
                                        최근 등록된 게시글이 없습니다.
                                    </AdminTd>
                                </tr>
                            ) : (
                                recentPost.map(post => (
                                    <tr key={post.id}>
                                        <AdminTd>{post.id}</AdminTd>
                                        <AdminTd>
                                            <Link to={`/post/${post.id}`}>
                                                {post.title}
                                            </Link>
                                        </AdminTd>
                                        <AdminTd>
                                            {(
                                                    post as Post & {
                                                        authorName?: string;
                                                        nickname?: string;
                                                    }
                                                ).nickname ??
                                                (post as Post & { authorName?: string })
                                                    .authorName ??
                                                "-"}
                                        </AdminTd>
                                        <AdminTd>
                                            {post.createdAt
                                                ? new Date(post.createdAt).toLocaleString()
                                                : "-"}
                                        </AdminTd>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </AdminTable>
                    </Card>
                    {/* 3. 최근 1:1 문의 목록 */}
                    <Card>
                        <AdminPageHeader>
                            <h2 style={{ margin: 0, fontSize: "1.125rem" }}>최근 1:1 문의</h2>
                            <Button as={Link} to="/admin/inquiry" variant="text" color="primary">
                                전체보기
                            </Button>
                        </AdminPageHeader>
                        <AdminTable>
                            <thead>

                            <AdminTh $width="8\%">ID</AdminTh>
                            <AdminTh $width="44\%">제목</AdminTh>
                            <AdminTh $width="18\%">작성자</AdminTh>
                            <AdminTh $width="12\%">상태</AdminTh>
                            <AdminTh $width="18\%">등록일</AdminTh>
                            </thead>
                            <tbody>
                            {recentInquiry.length === 0 ? (
                                <tr>

                                    <AdminTd
                                        colSpan={5}
                                        style={{ textAlign: "center", padding: "40px" }}>

                                        최근 등록된 1:1 문의가 없습니다.
                                    </AdminTd>
                                </tr>
                            ) : (
                                recentInquiry.map(inquiry => (
                                    <tr key={inquiry.id}>
                                        <AdminTd>{inquiry.id}</AdminTd>
                                        <AdminTd>
                                            <Link to={`/admin/inquiry/${inquiry.id}`}>
                                                {inquiry.title}
                                            </Link>
                                        </AdminTd>
                                        <AdminTd>{inquiry.user?.nickname ?? "-"}</AdminTd>
                                        <AdminTd>
                                            <Badge
                                                color={
                                                    inquiry.answer ? "success" : "warning"
                                                }>
                                                {inquiry.answer === "ANSWERED"
                                                    ? "답변완료"
                                                    : "대기중"}
                                            </Badge>
                                        </AdminTd>
                                        <AdminTd>
                                            {new Date(inquiry.createdAt).toLocaleString()}
                                        </AdminTd>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </AdminTable>
                    </Card>
                </div>
            )}
        </AdminContainer>
    );
}

export default AdminDashboard;