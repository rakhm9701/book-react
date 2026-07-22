import { Box, Container, Stack } from "@mui/material";

const list = [
  {
    productName: "Atomic Habit",
    productType: "Self growth",
    imagePath: "/img/events1.avif",
  },
  {
    productName: "Reader meetups",
    productType: "Community",
    imagePath: "/img/events2.avif",
  },
  {
    productName: "Biography picks",
    productType: "Editors choice",
    imagePath: "/img/events4.jpg",
  },
];

export default function Events() {
  return (
    <div className={"events-frame"}>
      <Container>
        <Stack className={"events-main"}>
          <Stack className={"section-heading"}>
            <span className={"section-kicker"}>Book culture</span>
            <Box className={"category-title"}>Events & Highlights</Box>
            <p>Small editorial cards to keep the homepage alive and useful.</p>
          </Stack>

          <Stack className={"events-info"}>
            {list.map((item) => (
              <article className={"events-info-frame"} key={item.productName}>
                <img src={item.imagePath} alt={item.productName} />
                <div className={"events-desc"}>
                  <span>{item.productType}</span>
                  <strong>{item.productName}</strong>
                  <p>Discover stories, authors, and collections worth reading.</p>
                </div>
              </article>
            ))}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
