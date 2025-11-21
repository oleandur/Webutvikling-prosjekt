import { useState } from "react";
import { ApolloError, useLazyQuery } from "@apollo/client";
import { Link, useNavigate } from "react-router-dom";
import NavBar from "../components/links/NavBar";
import Footer from "../components/links/Footer";
import { useMe } from "../hooks/user/useMe";
import { useLogout } from "../hooks/user/useLogout";
import { MY_REVIEWS } from "../graphql/user";
import Pagination from "../components/common/Pagination";
import { UserProfileCard } from "../components/user/UserProfileCard";
import { MyReviewsList, type Review } from "../components/user/MyReviewsList";

const PAGE_SIZE = 8;

type MyReviewsData = {
  myReviews: Review[];
  myReviewsTotal: number;
};
type MyReviewsVars = { first: number; offset: number };

export default function UserPage() {
  const navigate = useNavigate();
  const { me, loading, error } = useMe();
  const { logout, loading: loggingOut } = useLogout();
  const [showingReviews, setShowingReviews] = useState(false);
  const [page, setPage] = useState(1);

  const [
    loadReviews,
    { data: revData, loading: loadingReviews, error: reviewsError },
  ] = useLazyQuery<MyReviewsData, MyReviewsVars>(MY_REVIEWS, {
    variables: { first: PAGE_SIZE, offset: 0 },
    fetchPolicy: "cache-and-network",
  });

  const fetchPage = (pageNumber: number) => {
    const offset = (pageNumber - 1) * PAGE_SIZE;
    loadReviews({ variables: { first: PAGE_SIZE, offset } });
  };

  const totalPages = revData
    ? Math.max(1, Math.ceil(revData.myReviewsTotal / PAGE_SIZE))
    : 1;

  const handleToggleReviews = () => {
    if (showingReviews) {
      setShowingReviews(false);
      return;
    }
    setPage(1);
    setShowingReviews(true);
    fetchPage(1);
  };

  if (loading) {
    return (
      <>
        <NavBar />
        <main className="container">
          <p>Laster brukerdata…</p>
        </main>
      </>
    );
  }
  if (error) {
    return (
      <>
        <NavBar />
        <main className="container">
          <h1>Bruker</h1>
          <p>Kunne ikke hente brukerinfo: {String(error.message)}</p>
        </main>
      </>
    );
  }

  return (
    <>
      <NavBar />
      <main className="container user">
        {!me ? (
          <section aria-labelledby="user-not-logged">
            <h2 id="user-not-logged">Bruker</h2>
            <p>Du må være innlogget for å se denne siden.</p>
            <p>
              <Link className="knapp" to="/auth?mode=login">
                Logg inn
              </Link>
            </p>
          </section>
        ) : (
          <>
            <UserProfileCard
              name={me.displayName ?? me.email}
              email={me.email}
              onShowReviews={handleToggleReviews}
              showingReviews={showingReviews}
              onBack={() => navigate(-1)}
              onLogout={() => logout()}
              loggingOut={loggingOut}
            />
            {showingReviews && (
              <>
                <MyReviewsList
                  loading={loadingReviews}
                  error={reviewsError as ApolloError | undefined}
                  reviews={revData?.myReviews ?? []}
                />
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  isLoading={loadingReviews}
                  onFirst={() => {
                    if (page === 1) return;
                    setPage(1);
                    fetchPage(1);
                  }}
                  onPrev={() => {
                    if (page <= 1) return;
                    const prev = page - 1;
                    setPage(prev);
                    fetchPage(prev);
                  }}
                  onNext={() => {
                    if (!totalPages || page === totalPages) return;
                    const next = page + 1;
                    setPage(next);
                    fetchPage(next);
                  }}
                  onLast={() => {
                    if (!totalPages || page === totalPages) return;
                    setPage(totalPages);
                    fetchPage(totalPages);
                  }}
                />
              </>
            )}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
