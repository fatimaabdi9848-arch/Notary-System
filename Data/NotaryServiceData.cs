using Microsoft.Data.SqlClient;
using Notary_System_API_Integration.Models;
using System.Data;

namespace Notary_System_API_Integration.Data
{
    public class NotaryServiceData
    {
        string connstring = "data source=DESKTOP-4MF6S3R\\SQLEXPRESS02;initial catalog=Notary_System;integrated security=true;trustservercertificate=true";

        // GET

        public List<NotaryService> GetData()
        {
            List<NotaryService> services = new List<NotaryService>();

            SqlConnection con = new SqlConnection(connstring);

            string query = "SELECT * FROM NotaryServices";

            SqlDataAdapter da = new SqlDataAdapter(query, con);

            DataTable dt = new DataTable();

            da.Fill(dt);

            foreach (DataRow item in dt.Rows)
            {
                services.Add(new NotaryService
                {
                    ServiceID = int.Parse(item["ServiceID"].ToString()),
                    DocumentID = int.Parse(item["DocumentID"].ToString()),
                    ServiceDate = DateTime.Parse(item["ServiceDate"].ToString()),
                    Fee = decimal.Parse(item["Fee"].ToString())
                });
            }

            return services;
        }

        // INSERT

        public void InsertData(NotaryService add)
        {
            SqlConnection con = new SqlConnection(connstring);

            string query = @"INSERT INTO NotaryServices
                        (DocumentID,ServiceDate,Fee)
                        VALUES
                        (@DocumentID,@ServiceDate,@Fee)";

            SqlCommand cmd = new SqlCommand(query, con);

            cmd.Parameters.AddWithValue("@DocumentID", add.DocumentID);
            cmd.Parameters.AddWithValue("@ServiceDate", add.ServiceDate);
            cmd.Parameters.AddWithValue("@Fee", add.Fee);

            con.Open();

            cmd.ExecuteNonQuery();

            con.Close();
        }

        // UPDATE

        public int UpdateData(NotaryService update)
        {
            SqlConnection con = new SqlConnection(connstring);

            string query = @"UPDATE NotaryServices
                        SET DocumentID=@DocumentID,
                            ServiceDate=@ServiceDate,
                            Fee=@Fee
                        WHERE ServiceID=@ServiceID";

            SqlCommand cmd = new SqlCommand(query, con);

            cmd.Parameters.AddWithValue("@ServiceID", update.ServiceID);
            cmd.Parameters.AddWithValue("@DocumentID", update.DocumentID);
            cmd.Parameters.AddWithValue("@ServiceDate", update.ServiceDate);
            cmd.Parameters.AddWithValue("@Fee", update.Fee);

            con.Open();

            int result = cmd.ExecuteNonQuery();

            con.Close();

            return result;
        }

        // DELETE

        public int DeleteData(int id)
        {
            SqlConnection con = new SqlConnection(connstring);

            string query = "DELETE FROM NotaryServices WHERE ServiceID=@ServiceID";

            SqlCommand cmd = new SqlCommand(query, con);

            cmd.Parameters.AddWithValue("@ServiceID", id);

            con.Open();

            int result = cmd.ExecuteNonQuery();

            con.Close();

            return result;
        }
    }
}
