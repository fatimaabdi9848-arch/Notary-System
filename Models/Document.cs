namespace Notary_System_API_Integration.Models
{
    public class Document
    {
        public int DocumentID { get; set; }
        public int ClientID { get; set; }
        public string DocumentType { get; set; }
        public string Description { get; set; }
        public string Status { get; set; }
        public DateTime DateSubmitted { get; set; }
    }
}
