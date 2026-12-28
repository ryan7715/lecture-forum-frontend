import { useNavigate, useParams } from "react-router";
import { useCallback, useEffect, useState } from "react";
import type { Inquiry } from "../../../../types/inquiry.type.ts";
import adminInquiryApi from "../../../../api/admin/adminInquiryApi.ts";
import {
    DetailContent,
    DetailHeader,
    DetailWrapper,
    PostContainer,
    PostInfo,
    PostTitle,
} from "../../../../styles/PostStyles.tsx";
import { AdminButtonGroup } from "../../../../styles/AdminStyles.tsx";
import Button from "../../../../components/common/button/Button.tsx";
import AdminInquiryAnswerForm from "../../../../components/inquiry/AdminInquiryAnswerForm.tsx";
import AdminInquiryAnswerBox from "../../../../components/inquiry/AdminInquiryAnswerBox.tsx";

function AdminInquiryDetailPage() {
    const { inquiryId } = useParams<{ inquiryId: string }>();
    const navigate = useNavigate();

    const [inquiry, setInquiry] = useState<Inquiry | null>(null);
    const [isEdit, setIsEdit] = useState(false);

    // LoadInquiry 함수를 useCallback으로 관리한다.
    // inquiryId가 변경되면 새로운 함수가 생성되며,
    // 변결된 문의글 ID를 기준으로 데이터를 조회했다.
   const loadInquiry = useCallback(async () => {
       // URL에서 전달받은 inquiryId는 문자열이므로,
       // API에서 사용할 수 있도록 숫자형으로 변환한다.
       const parseId = Number(inquiryId);
       // 변환값이 유효한 숫자가 아니라면 API 요청을 실행하지 않는다.
       if (isNaN(parseId)) return;

       try {
           // 변환한 문의글 ID를 API에 전달하여 문의글 상세 정보를 조회한다.
           const result = await adminInquiryApi.getInquiry(parseId);
           // API에서 전달받은 문의글 데이터 inquiry 상태에 저장한다.
           setInquiry(result)
       } catch (error) {
           // API 요청 중 오류가 발생하면 콘솔에 오류 내용을 출력한다.
           console.log(error);
           alert("1:1 문의글을 불러오는데 실패했습니다.");
       }
   }, [inquiryId]);

    // 컴포넌트가 처음 랜더링된 이후, LoadInquiry를 실행한다.
    // LoadInquiry 함수가 변경되면 다시 실행하여 새로운 문의글을 조회한다.
    // LoadInquiry 함수를 실행하여 문의글 상세 정보를 불러온다.
    // LoadInquiry 함수가 변경되면 Effect도 다시 실행된다.
    useEffect(() => {
        loadInquiry().then(() => {});
    }, [loadInquiry]);

    // 문의글 데이터가 아직 없으면 화면을 랜더링 하지 않는다.
    // 데이터 조회가 완료되어 inquiry에 값이 저장되면 상세 화면을 출력한다.
    if (!inquiry) return null;

    return (
        <PostContainer>
            <DetailWrapper>
                <DetailHeader>
                    <PostTitle>{inquiry.title}</PostTitle>
                    <PostInfo>
                        <div className={"left-info"}>
                            <span>
                                {new Date(inquiry.createdAt).toLocaleString("ko-KR", {
                                    year: "numeric",
                                    month: "2-digit",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </span>
                            <span>
                                <b>{inquiry.user && inquiry.user.nickname}</b>
                            </span>
                        </div>
                    </PostInfo>
                </DetailHeader>
                <DetailContent>{inquiry.content}</DetailContent>

                {/*
                     만약에, 답변이 아직 달리지 않았다면 Textarea를 띄워서 답변을 달 수 있도록 할 것이고
                            답변이 이미 달렸다면 답변 내용이 출력될 수 있도록 함
                */}

                {inquiry.answer && !isEdit ? (
                    <AdminInquiryAnswerBox
                        inquiry={inquiry}
                        loadInquiry={loadInquiry}
                        setIsEdit={setIsEdit}
                    />
                ) : (
                    <AdminInquiryAnswerForm
                        inquiry={inquiry}
                        loadInquiry={loadInquiry}
                        isEdit={isEdit}
                        setIsEdit={setIsEdit}
                    />
                )}

                <AdminButtonGroup $align={"right"}>
                    <Button
                        color={"secondary"}
                        variant={"contained"}
                        onClick={() => navigate(`/admin/inquiry`)}>
                        목록으로
                    </Button>
                </AdminButtonGroup>
            </DetailWrapper>
        </PostContainer>
    );
}

export default AdminInquiryDetailPage;
