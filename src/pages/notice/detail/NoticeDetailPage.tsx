import { Link, useNavigate, useParams } from "react-router";
import { useCallback, useEffect, useState } from "react";
import {
    DetailContent,
    DetailHeader,
    DetailWrapper,
    PostContainer,
    PostInfo,
    PostTitle,
} from "../../../styles/PostStyles.tsx";
import { AdminButtonGroup } from "../../../styles/AdminStyles.tsx";
import Button from "../../../components/common/button/Button.tsx";
import type { Notice } from "../../../types/notice.type.ts";
import noticeApi from "../../../api/user/noticeApi.ts";
import { useAuthStore } from "../../../stores/authStore.ts";
import adminNoticeApi from "../../../api/admin/adminNoticeApi.ts";

function NoticeDetailPage() {
    // 글 상세 화면
    const { user } = useAuthStore();
    const isAdmin = user && user.role === "ADMIN";
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [notice, setNotice] = useState<Notice | null>(null);

    const loadNotice = useCallback(async () => {
        const parseId = Number(id);
        if (isNaN(parseId)) return;

        try {
            const result = await noticeApi.getNoticeById(parseId);
            setNotice(result);
        } catch (error) {
            console.log(error);
            alert("게시글을 불러오는데 실패했습니다.");
        }
    }, [id]);

    useEffect(() => {
        loadNotice().then(() => {});
    }, [id]);

    const onDelete = async () => {
        try {
            if (!confirm("삭제 하시겠습니까?")) return;

            await adminNoticeApi.deleteNotice(Number(id));
            navigate(isAdmin ? "/admin/notice" : "/notice");
        } catch (error) {
            console.log(error);
            alert("공지사항 삭제 시 서버 오류가 발생되었습니다.");
        }
    };

    if (!notice) return null;

    return (
        <PostContainer>
            <DetailWrapper>
                <DetailHeader>
                    <PostTitle>{notice.title}</PostTitle>
                    <PostInfo>
                        <div className={"left-info"}>
                            <span>
                                {new Date(notice.createdAt).toLocaleString("ko-KR", {
                                    year: "numeric",
                                    month: "2-digit",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </span>
                        </div>
                        <div className={"right-info"}>
                            <span>조회수 : {notice.views}</span>
                        </div>
                    </PostInfo>
                </DetailHeader>
                <DetailContent>{notice.content}</DetailContent>

                <AdminButtonGroup $align={"right"}>
                    {isAdmin && (
                        <>
                            <Button
                                color={"warning"}
                                variant={"contained"}
                                as={Link}
                                to={`/admin/notice/${id}/update`}>
                                수정
                            </Button>
                            <Button color={"error"} variant={"contained"} onClick={onDelete}>
                                삭제
                            </Button>
                        </>
                    )}
                    <Button
                        color={"secondary"}
                        variant={"contained"}
                        onClick={() => navigate(`/notice`)}>
                        목록으로
                    </Button>
                </AdminButtonGroup>
            </DetailWrapper>
        </PostContainer>
    );
}

export default NoticeDetailPage;
