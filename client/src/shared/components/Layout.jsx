import styled from "styled-components";
import Sidebar from "./Sidebar";

import { Outlet } from "react-router";
import { useState } from "react";

const StyledLayout = styled.div`
    position: relative;
    display: flex;
    width: 100%;
    height: 100vh;
`;

const LayoutContent = styled.div`
    width: 100%;
    overflow: scroll;
    transition: transform 0.3s;

    ${({ $isOpen = false }) => (!$isOpen ? "transform: translateX(-23%)" : "")};
`;

function Layout() {
    const [sidebarIsOpen, setSidebarIsOpen] = useState(true);
    return (
        <StyledLayout>
            <Sidebar isOpen={sidebarIsOpen} onToggle={setSidebarIsOpen} />

            <LayoutContent $isOpen={sidebarIsOpen}>
                <Outlet />
            </LayoutContent>
        </StyledLayout>
    );
}

export default Layout;
