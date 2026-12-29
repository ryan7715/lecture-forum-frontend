import { Link, useLocation, useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import {
    BoardTable,
    BoardTd,
    BoardTh,
    BoardWrapper,
    PostContainer,
    PostPageHeader,
    PostTitle,
} from "../../styles/PostStyles.tsx";
import Pagination from "../../components/common/pagination/Pagination.tsx";
import type { Notice } from "../../types/notice.type.ts";
import noticeApi from "../../api/user/noticeApi.ts";
import Button from "../../components/common/button/Button.tsx";

function NoticeListPage() {
    const location = useLocation(); // 위치(URL)를 꺼내올 수 있도록 하는 함수 (state)
    const isAdmin = location.pathname === "/admin/notice";
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const SIZE = 20;

    const [list, setList] = useState<Notice[]>([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const loadList = async () => {
            try {
                const result = await noticeApi.getNoticeList(page, SIZE);
                setList(result.list);
                setTotal(result.total);
            } catch (error) {
                console.log(error);
                alert("게시글 불러오는 중 오류가 발생되었습니다.");
            }
        };

        window.scrollTo({ top: 0, behavior: "smooth" });
        loadList().then(() => {});
    }, [page]);

    const onPageChange = (page: number) => {
        searchParams.set("page", page.toString());
        setSearchParams(searchParams);
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>
                    게시판 <small>총 {total}개의 글</small>
                </PostTitle>
                {/* 조건을 걸어서 /admin/notice 주소로 들어왔을 땐 글쓰기 버튼을 출력한다 */}
                {isAdmin && (
                    <Button
                        color={"primary"}
                        variant={"contained"}
                        as={Link}
                        to={"/admin/notice/create"}>
                        글쓰기
                    </Button>
                )}
            </PostPageHeader>

            <BoardWrapper>
                <BoardTable>
                    <thead>
                        <tr>
                            <BoardTh $width={"10%"}>번호</BoardTh>
                            <BoardTh>제목</BoardTh>
                            <BoardTh $width={"15%"}>작성일</BoardTh>
                            <BoardTh $width={"10%"}>조회수</BoardTh>
                        </tr>
                    </thead>
                    <tbody>
                        {list.length === 0 && (
                            <tr>
                                <BoardTd colSpan={5}>아직 작성된 게시글이 없습니다.</BoardTd>
                            </tr>
                        )}
                        {list.map(item => (
                            <tr key={item.id}>
                                <BoardTd>{item.id}</BoardTd>
                                <BoardTd className={"title-cell"}>
                                    <Link
                                        to={
                                            isAdmin
                                                ? `/admin/notice/${item.id}`
                                                : `/notice/${item.id}`
                                        }>
                                        {item.title}
                                    </Link>
                                </BoardTd>
                                <BoardTd>
                                    {/*
                                         Date 클래스의 메서드 중 toLocaleString()
                                         .toLocaleString(해당 지역, 옵션 객체)
                                     */}
                                    {new Date(item.createdAt).toLocaleString("ko-KR", {
                                        year: "numeric",
                                        month: "2-digit",
                                        day: "2-digit",
                                    })}
                                </BoardTd>
                                <BoardTd>{item.views}</BoardTd>
                            </tr>
                        ))}
                    </tbody>
                </BoardTable>
            </BoardWrapper>

            <Pagination
                currentPage={page}
                totalPage={Math.ceil(total / SIZE)}
                onPageChange={onPageChange}
            />
        </PostContainer>
    );
}

export default NoticeListPage;
