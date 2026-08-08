
import { Toaster as Sonner } from "@/components/ui/sonner";



import Navbar from "@/components/Navbar";
import Home from "@/pages/Home";
import SearchCards from "@/pages/SearchCards";
import Recommendations from "@/pages/Recommendations";
import SpellCheck from "@/pages/SpellCheck";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    
      <Toaster />
      <Sonner />
      
        <div className="min-h-screen flex flex-col bg-background">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<SearchCards />} />
              <Route path="/recommend" element={<Recommendations />} />
              <Route path="/spellcheck" element={<SpellCheck />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      
    
  </QueryClientProvider>
);

export default App;
