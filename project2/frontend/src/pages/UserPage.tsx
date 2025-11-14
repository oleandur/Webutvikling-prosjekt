// pages/UserPage.tsx  (container)
import { ApolloError, useLazyQuery } from "@apollo/client";
import { Link, useNavigate } from "react-router-dom";
import NavBar from "../components/common/NavBar";
import Footer from "../components/common/Footer";
import { useMe } from "../hooks/useMe";
import { useLogout } from "../hooks/useLogout";
import { MY_REVIEWS } from "../graphql/user";
import { UserProfileCard } from "../components/user/UserProfileCard";
import { MyReviewsList, type Review } from "../components/user/MyReviewsList";


type MyReviewsData = { myReviews: Review[] };
type MyReviewsVars = { first: number; offset: number };

export default function UserPage() {
  const navigate = useNavigate();
  const { me, loading, error } = useMe();
  const { logout, loading: loggingOut } = useLogout();

  const [
    loadReviews,
    { data: revData, loading: loadingReviews, called, error: reviewsError },
  ] = useLazyQuery<MyReviewsData, MyReviewsVars>(MY_REVIEWS, {
    variables: { first: 20, offset: 0 },
    fetchPolicy: "cache-and-network",
  });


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
              onShowReviews={() => loadReviews()}
              showingReviews={called}
              onBack={() => navigate(-1)}
              onLogout={() => logout()}
              loggingOut={loggingOut}
            />
            {called && (
              <MyReviewsList
                loading={loadingReviews}
                error={reviewsError as ApolloError | undefined}
                reviews={(revData?.myReviews ?? [])}
              />
            )}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
