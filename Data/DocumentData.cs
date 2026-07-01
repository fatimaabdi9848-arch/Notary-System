using System.Data;
using Microsoft.Data.SqlClient;
using Notary_System_API_Integration.Models;

namespace Notary_System_API_Integration.Data
{
    public class DocumentData
    {
        string connstring = "data source=DESKTOP-4MF6S3R\\SQLEXPRESS02;initial catalog=Notary_System;integrated security=true;trustservercertificate=true";

        // GET

        public List<Document> GetData()
        {
            List<Document> docs = new List<Document>();

            SqlConnection con = new SqlConnection(connstring);

            string query = "SELECT * FROM Documents";

            SqlDataAdapter da = new SqlDataAdapter(query, con);

            DataTable dt = new DataTable();

            da.Fill(dt);

            foreach (DataRow item in dt.Rows)
            {
                docs.Add(new Document
                {
                    DocumentID = int.Parse(item["DocumentID"].ToString()),
                    ClientID = int.Parse(item["ClientID"].ToString()),
                    DocumentType = item["DocumentType"].ToString(),
                    Description = item["Description"].ToString(),
                    Status = item["Status"].ToString(),
                    DateSubmitted = DateTime.Parse(item["DateSubmitted"].ToString())
                });
            }

            return docs;
        }

        // INSERT

        public void InsertData(Document add)
        {
            SqlConnection con = new SqlConnection(connstring);

            string query = @"INSERT INTO Documents
                        (ClientID,DocumentType,Description,Status,DateSubmitted)
                        VALUES
                        (@ClientID,@DocumentType,@Description,@Status,@DateSubmitted)";

            SqlCommand cmd = new SqlCommand(query, con);

            cmd.Parameters.AddWithValue("@ClientID", add.ClientID);
            cmd.Parameters.AddWithValue("@DocumentType", add.DocumentType);
            cmd.Parameters.AddWithValue("@Description", add.Description);
            cmd.Parameters.AddWithValue("@Status", add.Status);
            cmd.Parameters.AddWithValue("@DateSubmitted", add.DateSubmitted);


            con.Open();

            cmd.ExecuteNonQuery();

            con.Close();
        }

        // UPDATE

        public int UpdateData(Document update)
        {
            SqlConnection con = new SqlConnection(connstring);

            string query = @"UPDATE Documents
                        SET ClientID=@ClientID,
                            DocumentType=@DocumentType,
                            Description=@Description,
                            Status=@Status,
                            DateSubmitted=@DateSubmitted
                        WHERE DocumentID=@DocumentID";

            SqlCommand cmd = new SqlCommand(query, con);

            cmd.Parameters.AddWithValue("@DocumentID", update.DocumentID);
            cmd.Parameters.AddWithValue("@ClientID", update.ClientID);
            cmd.Parameters.AddWithValue("@DocumentType", update.DocumentType);
            cmd.Parameters.AddWithValue("@Description", update.Description);
            cmd.Parameters.AddWithValue("@Status", update.Status);
            cmd.Parameters.AddWithValue("@DateSubmitted", update.DateSubmitted);

            con.Open();

            int result = cmd.ExecuteNonQuery();

            con.Close();

            return result;
        }

        // DELETE

        public int DeleteData(int id)
        {
            SqlConnection con = new SqlConnection(connstring);

            string query = "DELETE FROM Documents WHERE DocumentID=@DocumentID";

            SqlCommand cmd = new SqlCommand(query, con);

            cmd.Parameters.AddWithValue("@DocumentID", id);

            con.Open();

            int result = cmd.ExecuteNonQuery();

            con.Close();

            return result;
        }
    }
}
