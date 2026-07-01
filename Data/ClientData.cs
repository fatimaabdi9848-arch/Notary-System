using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Notary_System_API_Integration.Models;
using System.Data;

namespace Notary_System_API_Integration.Data
{
    public class ClientData
    {
        string connstring = "data source=DESKTOP-4MF6S3R\\SQLEXPRESS02;initial catalog=Notary_System;integrated security=true;trustservercertificate=true";

        // GET

        public List<Client> GetData()
        {
            List<Client> clients = new List<Client>();

            SqlConnection con = new SqlConnection(connstring);

            string query = "SELECT * FROM Clients";

            SqlDataAdapter da = new SqlDataAdapter(query, con);

            DataTable dt = new DataTable();

            da.Fill(dt);

            foreach (DataRow item in dt.Rows)
            {
                clients.Add(new Client
                {
                    ClientID = int.Parse(item["ClientID"].ToString()),
                    FullName = item["FullName"].ToString(),
                    Phone = item["Phone"].ToString(),
                    Address = item["Address"].ToString()
                });
            }

            return clients;
        }

        // INSERT

        public void InsertData(Client add)
        {
            SqlConnection con = new SqlConnection(connstring);

            string query = @"INSERT INTO Clients
                        (FullName,Phone,Address)
                        VALUES
                        (@FullName,@Phone,@Address)";

            SqlCommand cmd = new SqlCommand(query, con);

            cmd.Parameters.AddWithValue("@FullName", add.FullName);
            cmd.Parameters.AddWithValue("@Phone", add.Phone);
            cmd.Parameters.AddWithValue("@Address", add.Address);

            con.Open();

            cmd.ExecuteNonQuery();

            con.Close();
        }

        // UPDATE

        public int UpdateData(Client update)
        {
            SqlConnection con = new SqlConnection(connstring);

            string query = @"UPDATE Clients
                         SET FullName=@FullName,
                             Phone=@Phone,
                             Address=@Address
                         WHERE ClientID=@ClientID";

            SqlCommand cmd = new SqlCommand(query, con);

            cmd.Parameters.AddWithValue("@ClientID", update.ClientID);
            cmd.Parameters.AddWithValue("@FullName", update.FullName);
            cmd.Parameters.AddWithValue("@Phone", update.Phone);
            cmd.Parameters.AddWithValue("@Address", update.Address);

            con.Open();

            int result = cmd.ExecuteNonQuery();

            con.Close();

            return result;
        }

        // DELETE

        public int DeleteData(int id)
        {
            SqlConnection con = new SqlConnection(connstring);

            string query = "DELETE FROM Clients WHERE ClientID=@ClientID";

            SqlCommand cmd = new SqlCommand(query, con);

            cmd.Parameters.AddWithValue("@ClientID", id);

            con.Open();

            int result = cmd.ExecuteNonQuery();

            con.Close();

            return result;
        }

        // SEARCH CLIENT BY NAME

        public List<Client> SearchClient(string name)
        {
            List<Client> clients = new List<Client>();

            SqlConnection con = new SqlConnection(connstring);

            string query = "SELECT * FROM Clients WHERE FullName LIKE @name";

            SqlCommand cmd = new SqlCommand(query, con);

            cmd.Parameters.AddWithValue("@name", "%" + name + "%");

            SqlDataAdapter da = new SqlDataAdapter(cmd);

            DataTable dt = new DataTable();

            da.Fill(dt);

            foreach (DataRow item in dt.Rows)
            {
                clients.Add(new Client
                {
                    ClientID = int.Parse(item["ClientID"].ToString()),
                    FullName = item["FullName"].ToString(),
                    Phone = item["Phone"].ToString(),
                    Address = item["Address"].ToString()
                });
            }

            return clients;
        }
    }
}
