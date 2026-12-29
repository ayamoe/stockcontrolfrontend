import { useEffect, useState } from "react";
import Table from "../../../Components/Common/Table/Table";
import { getFields } from "../../../Services/config/fieldConfig";
import { getAssignment } from "../../../Services/assignmentService";
import { useAuth } from "../../../Hooks/useAuth";

export default function AssignmentHistory() {
    const { token } = useAuth();
    const fields = getFields("assignment");

    const [product, setProduct] = useState([]);
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(10);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading] = useState(false);

    const fetchAssignment = async () => {
        try {
            setLoading(true);

            const response = await getAssignment(token);

            setProduct(response.content || []);
            setTotalPages(response.totalPages || 0);

            console.log("Assignment Data:", response);
        } catch (error) {
            console.error("Assignment Fetch Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            fetchAssignment();
        }
    }, [token, page, size]);

    return (
        <div>
            <h2>Assignment History</h2>

            {loading ? (
                <p>Loading assignments...</p>
            ) : (
                <Table
                    data={product}
                    fields={fields}
                    pagename="Assignment"
                />
            )}

            <div className="pagination">
                <button
                    disabled={page === 0}
                    onClick={() => setPage(prev => prev - 1)}
                >
                    Previous
                </button>

                <span>
                    Page {page + 1} of {totalPages}
                </span>

                <button
                    disabled={page + 1 >= totalPages}
                    onClick={() => setPage(prev => prev + 1)}
                >
                    Next
                </button>
            </div>
        </div>
    );
}