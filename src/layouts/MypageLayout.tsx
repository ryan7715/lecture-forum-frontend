import styled from "styled-components";
import MypageAside from "../components/layout/mypage/MypageAside.tsx";
import { Outlet } from "react-router";

function MypageLayout() {
    return (
        <MypageContainer>
            <div>
                <MypageAside />
            </div>

            <ContentArea>
                <Outlet />
            </ContentArea>
        </MypageContainer>
    );
}

export default MypageLayout;

const MypageContainer = styled.div`
    display: flex;
    gap: 30px;
`;

const ContentArea = styled.div`
    flex: 1;
    display: flex;
    flex-direction: column;
`;
