import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import {
    FormDivider,
    FormWrapper,
    PostContainer,
    PostPageHeader,
    PostTitle,
} from "../../../../styles/PostStyles.tsx";
import InputGroup from "../../../../components/common/input/InputGroup.tsx";
import TextareaGroup from "../../../../components/common/textarea/TextareaGroup.tsx";
import { AdminButtonGroup } from "../../../../styles/AdminStyles.tsx";
import Button from "../../../../components/common/button/Button.tsx";
import { type NoticeInputType, noticeSchema } from "../../../../schemas/notice/noticeSchema.ts";
import noticeApi from "../../../../api/user/noticeApi.ts";
import adminNoticeApi from "../../../../api/admin/adminNoticeApi.ts";

function AdminNoticeUpdatePage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    // useState를 쓸거야 -> 값을 받아와야된다는 생각을 했을 텐데,
    // "수정"페이지라 react-hook-form을 쓸거니까 state가 필요 없다
    const {
        register,
        handleSubmit,
        setValues,
        formState: { errors, isSubmitting },
    } = useForm<NoticeInputType>({
        resolver: zodResolver(noticeSchema),
        mode: "onBlur",
    });

    useEffect(() => {
        const loadPost = async () => {
            const parseId = Number(id);
            if (isNaN(parseId)) return;

            try {
                const result = await noticeApi.getNoticeById(parseId);
                setValues({
                    title: result.title,
                    content: result.content,
                });
            } catch (error) {
                console.log(error);
                alert("게시글을 불러오는데 실패했습니다.");
            }
        };

        loadPost().then(() => {});
    }, [id]);

    const onSubmit = async (input: NoticeInputType) => {
        try {
            await adminNoticeApi.updateNotice(Number(id), input);
            navigate(`/admin/notice/${id}`);
        } catch (error) {
            console.log(error);
            alert("글 수정이 실패되었습니다.");
        }
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>공지사항 수정</PostTitle>
            </PostPageHeader>
            <FormWrapper onSubmit={handleSubmit(onSubmit)}>
                <InputGroup
                    label={"제목"}
                    id={"title"}
                    placeholder={"제목은 필수값입니다."}
                    errorMessage={errors.title?.message}
                    registerObj={register("title")}
                />
                <TextareaGroup
                    label={"내용"}
                    id={"content"}
                    placeholder={"내용은 필수값입니다."}
                    errorMessage={errors.content?.message}
                    registerObj={register("content")}
                />
                <FormDivider />

                <AdminButtonGroup $align={"right"}>
                    <Button color={"primary"} variant={"text"} onClick={() => navigate(-1)}>
                        취소
                    </Button>
                    <Button
                        color={"primary"}
                        variant={"contained"}
                        type={"submit"}
                        disabled={isSubmitting}>
                        등록
                    </Button>
                </AdminButtonGroup>
            </FormWrapper>
        </PostContainer>
    );
}

export default AdminNoticeUpdatePage;
