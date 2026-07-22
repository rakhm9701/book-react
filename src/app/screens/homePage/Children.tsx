import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveKidsBooks } from "./selector";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";
import { useHistory } from "react-router-dom";

const kidsBooksRetriever = createSelector(retrieveKidsBooks, (kidsBooks) => ({
  kidsBooks,
}));

export default function Children() {
  const history = useHistory();
  const { kidsBooks } = useSelector(kidsBooksRetriever);

  const chooseBookHandler = (id: string) => {
    history.push(`/products/${id}`);
  };

  return (
    <div className={"popular-children-frame"}>
      <Container>
        <Stack className={"popular-section"}>
          <Stack className={"section-heading compact"}>
            <span className={"section-kicker"}>For young readers</span>
            <Box className={"category-title"}>Kids Bestsellers</Box>
          </Stack>

          <Stack className={"cards-frame horizontal-books"}>
            {kidsBooks.length !== 0 ? (
              kidsBooks.map((product: Product) => {
                const imagePath = `${serverApi}/${product.productImages[0]}`;
                const oldPrice = Math.floor(product.productPrice * 1.3);
                return (
                  <article
                    className={"kids-card"}
                    key={product._id}
                    onClick={() => chooseBookHandler(product._id)}
                  >
                    <div className={"kids-cover"}>
                      <img src={imagePath} alt={product.productName} />
                    </div>
                    <div className={"kids-detail"}>
                      <h3>{product.productName}</h3>
                      <p>{product.productAuthor}</p>
                      <div className={"price-row"}>
                        <span>${oldPrice}</span>
                        <strong>${product.productPrice}</strong>
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <Box className="no-data">Kids books are not available yet.</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
