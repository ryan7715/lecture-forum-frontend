import Button from "../../../components/common/button/Button.tsx";
import { Link } from "react-router";
import {
    AdminButtonGroup,
    AdminContainer,
    AdminLoadingText,
    AdminPageHeader,
    AdminTable,
    AdminTd,
    AdminTh,
    AdminTitle,
} from "../../../styles/AdminStyles.tsx";
import { useEffect, useState } from "react";
import { type Category, CategoryState } from "../../../types/category.types.ts";
import axiosInstance from "../../../api/axiosInstance.ts";
import Card from "../../../components/common/card/Card.tsx";
import Badge from "../../../components/common/badge/Badge.tsx";
import { FiEdit, FiTrash2 } from "react-icons/fi";

function AdminCategoryListPage() {
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState<Category[]>([]);

    // useEffect 에서 첫번째 매개변수에 제공되는 함수에는 async를 쓸 수 없다
    useEffect(() => {
        const loadCategories = async () => {
            // fetch("http://localhost:8000/admin/category")
            //     .then(res => res.json())
            //     .then(json => setCategories(json.data))
            //     .catch(err => console.log(err))
            //     .finally(() => setLoading(false));

            // try {
            //     // fetch를 통해 받아오면 response 자체가 body
            //     const response = await fetch("http://localhost:8000/admin/category");
            //     const json = response.json();
            //     setCategories(json.data);
            // } catch (error) {
            //     console.log(error);
            // } finally {
            //     setLoading(false);
            // }

            try {
                const response = await axiosInstance.get("/admin/category");
                // axios는 json 가공처리를 자동으로 해준다
                // axios는 응답 내용(body)가 response.data에 들어온다
                setCategories(response.data.data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
                console.log(categories);
            }
        };

        loadCategories().then(() => {});
    }, []);

    const handleToggleCategoryStatus = async (id: number) => {
        try {
            // 1. 백엔드에게 "이 일련번호의 상태를 바꿔줘"

            // 2. 응답이 도착됨

            // 3. (성공이면) 목록 갱신
        } catch (error) {}
    };

    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>카테고리 관리</AdminTitle>
                <Button
                    color={"primary"}
                    variant={"contained"}
                    as={Link}
                    to={"/admin/category/create"}>
                    + 카테고리 추가
                </Button>
            </AdminPageHeader>

            <Card padding={"32px"}>
                {loading ? (
                    <AdminLoadingText>불러오는 중...</AdminLoadingText>
                ) : (
                    <AdminTable>
                        <thead>
                            <tr>
                                <AdminTh $width={"10%"}>ID</AdminTh>
                                <AdminTh $width={"65%"}>카테고리명</AdminTh>
                                <AdminTh $width={"15%"}>상태</AdminTh>
                                <AdminTh $width={"15%"}>관리</AdminTh>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.length === 0 && (
                                <tr>
                                    <AdminTd colSpan={4}>등록된 카테고리가 없습니다.</AdminTd>
                                </tr>
                            )}
                            {categories.map(item => (
                                <tr key={item.id}>
                                    <AdminTd>{item.id}</AdminTd>
                                    <AdminTd>{item.name}</AdminTd>
                                    <AdminTd>
                                        <Badge
                                            color={
                                                item.status === CategoryState.ACTIVE
                                                    ? "success"
                                                    : "secondary"
                                            }>
                                            {item.status === CategoryState.ACTIVE
                                                ? "활성"
                                                : "비활성"}
                                        </Badge>
                                    </AdminTd>
                                    <AdminTd>
                                        <AdminButtonGroup $align={"left"}>
                                            <Button
                                                color={"primary"}
                                                variant={"icon"}
                                                as={Link}
                                                to={`/admin/category/edit/${item.id}`}>
                                                <FiEdit />
                                            </Button>
                                            <Button
                                                color={"error"}
                                                variant={"icon"}
                                                onClick={() => handleToggleCategoryStatus(item.id)}>
                                                <FiTrash2 />
                                            </Button>
                                        </AdminButtonGroup>
                                    </AdminTd>
                                </tr>
                            ))}
                        </tbody>
                    </AdminTable>
                )}
            </Card>
        </AdminContainer>
    );
}

export default AdminCategoryListPage;
