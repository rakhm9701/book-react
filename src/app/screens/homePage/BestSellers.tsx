import React from "react";
import { Box, Container, Stack } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveBestSellers } from "./selector";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";
import { useHistory } from "react-router-dom";

const bestSellersRetriever = createSelector(
  retrieveBestSellers,
  (bestSellers) => ({ bestSellers })
);

export default function PopularBooks() {
  const { bestSellers } = useSelector(bestSellersRetriever);
  const history = useHistory();

  const chooseBookHandler = (id: string) => {
    history.push(`/products/${id}`);
  };

  return (
    <div className={"popular-dishes-frame"}>
      <Container>
        <Stack className={"popular-section"}>
          <Stack className={"section-heading"}>
            <span className={"section-kicker"}>Reader favorites</span>
            <Box className={"category-title"}>This Month Bestsellers</Box>
            <p>
              Hand-picked books with strong reader interest and trusted authors.
            </p>
          </Stack>

          <Stack className={"cards-frame books-grid bestseller-grid"}>
            {bestSellers.length !== 0 ? (
              bestSellers.map((product: Product, index: number) => {
                const imagePath = `${serverApi}/${product.productImages[0]}`;
                return (
                  <article
                    className={`book-card ${index === 0 ? "featured" : ""}`}
                    key={product._id}
                    onClick={() => chooseBookHandler(product._id)}
                  >
                    <div className={"book-cover"}>
                      <img src={imagePath} alt={product.productName} />
                      <span className={"book-rank"}>#{index + 1}</span>
                    </div>
                    <div className={"book-detail"}>
                      <span className={"book-label"}>Bestseller</span>
                      <h3>{product.productName}</h3>
                      <p>{product.productAuthor}</p>
                      <div className={"book-footer"}>
                        <strong>${product.productPrice}</strong>
                        <span>
                          <FavoriteIcon fontSize="inherit" /> {product.productLikes}
                        </span>
                        <span>
                          <VisibilityIcon fontSize="inherit" /> {product.productViews}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <Box className="no-data">Books are not available yet.</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
