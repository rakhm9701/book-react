import { Box, Container, Stack } from "@mui/material";
import { retrieveTopUsers } from "./selector";
import { createSelector } from "@reduxjs/toolkit";
import { serverApi } from "../../../lib/config";
import { useSelector } from "react-redux";
import { Member } from "../../../lib/types/member";

const topUsersRetriever = createSelector(retrieveTopUsers, (topUsers) => ({
  topUsers,
}));

export default function ActiveUsers() {
  const { topUsers } = useSelector(topUsersRetriever);
  return (
    <div className={"active-users-frame"}>
      <Container>
        <Stack className={"main"}>
          <Stack className={"section-heading compact"}>
            <span className={"section-kicker"}>Community</span>
            <Box className={"category-title"}>Active Readers</Box>
          </Stack>
          <Stack className={"cards-frame reader-row"}>
            {topUsers.length !== 0 ? (
              topUsers.map((member: Member) => {
                const imagePath = member.memberImage
                  ? `${serverApi}/${member.memberImage}`
                  : "/icons/default-user.svg";
                return (
                  <Stack className={"reader-card"} key={member._id}>
                    <img src={imagePath} alt={member.memberNick} />
                    <strong>{member.memberNick}</strong>
                    <span>Book lover</span>
                  </Stack>
                );
              })
            ) : (
              <Box className="no-data">No active readers yet.</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
