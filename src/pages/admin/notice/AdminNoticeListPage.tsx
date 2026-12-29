import { useSearchParams } from "react-router";
import type { Notice } from "../../../types/notice.type.ts";
import { useEffect, useState } from "react";
import noticeApi from "../../../api/user/noticeApi.ts";
import {
    AdminContainer,
    AdminPageHeader,
    AdminTable,
    AdminTd,
    AdminTh,
    AdminTitle,
} from "../../../styles/AdminStyles.tsx";
import Pagination from "../../../components/common/pagination/Pagination.tsx";


function AdminNoticeListPage() {
    const [ searchParams, setSearchParams] = useSearchParams();

    const page = Number(searchParams.get("page")) || 1;
    const SIZE = 20;

    const [ list, setList] = useState<Notice[]>([]);
    const [ total, setTotal] = useState(0);


    const loadList = async  () => {
        try {
            const result = await noticeApi.getNoticeList(page, SIZE);
            setList(result.list);
            setTotal(result.total);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        loadList().then(() => {});
    }, [page]);

    const onPageChange = (page: number) => {
        searchParams.set("page", page.toString());
        setSearchParams(searchParams);
    };


    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>공지상황 관리</AdminTitle>
            </AdminPageHeader>

            <AdminTable>
                <thead>
                    <tr>
                        <AdminTh>번호</AdminTh>
                        <AdminTh>제목</AdminTh>
                        <AdminTh>조회수</AdminTh>
                        <AdminTh>작성일</AdminTh>
                    </tr>
                </thead>

                <tbody>
                    {list.length === 0 && (
                        <tr>
                            <AdminTd colSpan={4}>등록된 공지사황이 없습니다.</AdminTd>
                        </tr>
                    )}

                    {list.map(item => (
                        <tr key={item.id}>
                            <AdminTd>{item.id}</AdminTd>
                            <AdminTd>{item.title}</AdminTd>
                            <AdminTd>{item.views}</AdminTd>
                            <AdminTd>{new Date(item.createdAt).toLocaleDateString()}</AdminTd>
                        </tr>
                    ))}
                </tbody>
            </AdminTable>
            <Pagination
                currentPage={page}
                totalPage={Math.ceil(total / SIZE)}
                onPageChange={onPageChange} />
        </AdminContainer>
    );
}

export default AdminNoticeListPage;

